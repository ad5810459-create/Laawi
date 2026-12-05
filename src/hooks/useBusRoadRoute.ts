import { useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { BusDirection, getStopCoordinate, LatLngPoint } from '../data/busLines';

export type TrafficSpeedLevel = 'NORMAL' | 'SLOW' | 'TRAFFIC_JAM';

export interface SpeedSegment {
  path: LatLngPoint[];
  speed: TrafficSpeedLevel;
}

export interface ComputedRouteLeg {
  path: LatLngPoint[];
  cumDistancesMeters: number[];
  totalDistanceMeters: number;
  durationMillis: number;
  staticDurationMillis: number;
  speedSegments: SpeedSegment[];
}

export interface ComputedBusRoute {
  routeKey: string;
  fullPath: LatLngPoint[];
  legs: ComputedRouteLeg[];
  totalDurationMillis: number;
  totalStaticDurationMillis: number;
  liveTrafficDelayMinutes: number;
  hasTrafficSlowdown: boolean;
  isLiveGoogleTraffic: boolean;
}

const routeCache: Partial<Record<string, ComputedBusRoute>> = {};
const googleFailedCache: Partial<Record<string, boolean>> = {};
const osrmFailedCache: Partial<Record<string, boolean>> = {};
const inFlightRequests: Partial<Record<string, Promise<ComputedBusRoute | null>>> = {};

function haversineMeters(a: LatLngPoint, b: LatLngPoint): number {
  const R = 6_371_000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function buildCumulativeDistances(path: LatLngPoint[]): {
  cumDistancesMeters: number[];
  totalDistanceMeters: number;
} {
  if (path.length === 0) {
    return { cumDistancesMeters: [0], totalDistanceMeters: 0 };
  }
  const cum: number[] = [0];
  let total = 0;
  for (let i = 1; i < path.length; i += 1) {
    total += haversineMeters(path[i - 1], path[i]);
    cum.push(total);
  }
  return { cumDistancesMeters: cum, totalDistanceMeters: total };
}

export function buildFallbackRoadRoute(
  routeKey: string,
  direction: BusDirection,
): ComputedBusRoute {
  const stops = direction.stops;
  const fullPath: LatLngPoint[] = stops.map((s) => getStopCoordinate(s.name));
  const legs: ComputedRouteLeg[] = [];
  let totalDurationMillis = 0;

  for (let i = 0; i < stops.length - 1; i += 1) {
    const p1 = fullPath[i];
    const p2 = fullPath[i + 1];
    const legPath = [p1, p2];
    const { cumDistancesMeters, totalDistanceMeters } = buildCumulativeDistances(legPath);
    const spanMin = Math.max(1, stops[i + 1].offsetMin - stops[i].offsetMin);
    const durationMillis = spanMin * 60_000;
    totalDurationMillis += durationMillis;
    legs.push({
      path: legPath,
      cumDistancesMeters,
      totalDistanceMeters,
      durationMillis,
      staticDurationMillis: durationMillis,
      speedSegments: [{ path: legPath, speed: 'NORMAL' }],
    });
  }

  return {
    routeKey,
    fullPath,
    legs,
    totalDurationMillis,
    totalStaticDurationMillis: totalDurationMillis,
    liveTrafficDelayMinutes: 0,
    hasTrafficSlowdown: false,
    isLiveGoogleTraffic: false,
  };
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('429')
  );
}

interface OsrmApiResponse {
  code?: string;
  routes?: Array<{
    duration?: number;
    geometry?: {
      coordinates?: Array<[number, number]>;
    };
    legs?: Array<{
      duration?: number;
      steps?: Array<{
        geometry?: {
          coordinates?: Array<[number, number]>;
        };
      }>;
    }>;
  }>;
}

async function fetchOsrmRoadRoute(
  routeKey: string,
  coords: LatLngPoint[],
): Promise<ComputedBusRoute | null> {
  if (osrmFailedCache[routeKey] || coords.length < 2) return null;

  try {
    const coordStr = coords.map((pt) => `${pt.lng},${pt.lat}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson&steps=true`;
    const res = await fetch(url);
    if (!res.ok) {
      osrmFailedCache[routeKey] = true;
      return null;
    }

    const data = (await res.json()) as OsrmApiResponse;
    const primary = data.routes?.[0];
    if (data.code !== 'Ok' || !primary || !primary.legs || primary.legs.length === 0) {
      osrmFailedCache[routeKey] = true;
      return null;
    }

    const mappedLegs: ComputedRouteLeg[] = primary.legs.map((leg, idx) => {
      const legPoints: LatLngPoint[] = [];
      for (const step of leg.steps ?? []) {
        for (const pair of step.geometry?.coordinates ?? []) {
          const pt = { lat: pair[1], lng: pair[0] };
          const prev = legPoints[legPoints.length - 1];
          if (!prev || Math.abs(prev.lat - pt.lat) > 1e-6 || Math.abs(prev.lng - pt.lng) > 1e-6) {
            legPoints.push(pt);
          }
        }
      }

      const rawPath =
        legPoints.length >= 2
          ? legPoints
          : [coords[idx], coords[Math.min(idx + 1, coords.length - 1)]];

      const { cumDistancesMeters, totalDistanceMeters } = buildCumulativeDistances(rawPath);
      const durationMs = Math.max(15_000, Math.round((leg.duration ?? 60) * 1000));

      return {
        path: rawPath,
        cumDistancesMeters,
        totalDistanceMeters,
        durationMillis: durationMs,
        staticDurationMillis: durationMs,
        speedSegments: [{ path: rawPath, speed: 'NORMAL' }],
      };
    });

    const fullCoords = primary.geometry?.coordinates;
    const fullPath: LatLngPoint[] =
      fullCoords && fullCoords.length >= 2
        ? fullCoords.map(([lng, lat]) => ({ lat, lng }))
        : mappedLegs.flatMap((leg) => leg.path);

    const totalDurationMillis = mappedLegs.reduce((acc, l) => acc + l.durationMillis, 0);

    const computed: ComputedBusRoute = {
      routeKey,
      fullPath,
      legs: mappedLegs,
      totalDurationMillis,
      totalStaticDurationMillis: totalDurationMillis,
      liveTrafficDelayMinutes: 0,
      hasTrafficSlowdown: false,
      isLiveGoogleTraffic: false,
    };

    routeCache[routeKey] = computed;
    return computed;
  } catch {
    osrmFailedCache[routeKey] = true;
    return null;
  }
}

export function useBusRoadRoute(
  lineNumber: string,
  dirIdx: 0 | 1,
  direction: BusDirection,
): { roadRoute: ComputedBusRoute; isLoadingRoadRoute: boolean } {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const routesLib = useMapsLibrary('routes');
  const routeKey = `${lineNumber}-${dirIdx}`;
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const [roadRoute, setRoadRoute] = useState<ComputedBusRoute>(() => {
    return routeCache[routeKey] ?? buildFallbackRoadRoute(routeKey, direction);
  });
  const [isLoadingRoadRoute, setIsLoadingRoadRoute] = useState(false);

  useEffect(() => {
    if (routeCache[routeKey]) {
      setRoadRoute(routeCache[routeKey]);
    } else {
      setRoadRoute(buildFallbackRoadRoute(routeKey, directionRef.current));
    }
  }, [routeKey]);

  useEffect(() => {
    if (routeCache[routeKey]) {
      return;
    }

    const useGoogle = Boolean(apiKey) && Boolean(routesLib) && !googleFailedCache[routeKey];
    if (!useGoogle && osrmFailedCache[routeKey]) {
      return;
    }
    // Wait briefly if API key exists and routesLib hasn't loaded yet, unless failed
    if (apiKey && !routesLib && !googleFailedCache[routeKey]) {
      return;
    }

    let cancelled = false;
    setIsLoadingRoadRoute(true);

    const fetchRoute = async (): Promise<ComputedBusRoute | null> => {
      if (inFlightRequests[routeKey]) {
        return inFlightRequests[routeKey];
      }

      const stops = directionRef.current.stops;
      if (stops.length < 2) return null;

      const coords = stops.map((s) => getStopCoordinate(s.name));

      if (!useGoogle) {
        const osrmPromise = fetchOsrmRoadRoute(routeKey, coords).finally(() => {
          delete inFlightRequests[routeKey];
        });
        inFlightRequests[routeKey] = osrmPromise;
        return osrmPromise;
      }

      const request: google.maps.routes.ComputeRoutesRequest = {
        origin: coords[0],
        destination: coords[coords.length - 1],
        intermediates: coords.slice(1, -1).map((pt) => ({
          location: pt,
          via: false,
        })),
        travelMode: 'DRIVING',
        routingPreference: 'TRAFFIC_AWARE',
        extraComputations: ['TRAFFIC_ON_POLYLINE'],
        polylineQuality: 'HIGH_QUALITY',
        fields: [
          'path',
          'legs',
          'durationMillis',
          'staticDurationMillis',
          'distanceMeters',
          'speedPaths',
        ],
        internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
      };

      const promise = routesLib!.Route.computeRoutes(request)
        .then(async ({ routes }) => {
          const primary = routes?.[0];
          if (!primary || !primary.legs || primary.legs.length === 0) {
            googleFailedCache[routeKey] = true;
            return fetchOsrmRoadRoute(routeKey, coords);
          }

          const mappedLegs: ComputedRouteLeg[] = primary.legs.map((leg, idx) => {
            const rawPath =
              leg.path && leg.path.length >= 2
                ? leg.path.map((p) => ({ lat: p.lat, lng: p.lng }))
                : [coords[idx], coords[Math.min(idx + 1, coords.length - 1)]];

            const { cumDistancesMeters, totalDistanceMeters } = buildCumulativeDistances(rawPath);

            const speedSegments: SpeedSegment[] =
              leg.speedPaths && leg.speedPaths.length > 0
                ? leg.speedPaths
                    .filter((sp) => sp.path && sp.path.length >= 2)
                    .map((sp) => ({
                      path: sp.path.map((p) => ({ lat: p.lat, lng: p.lng })),
                      speed: (sp.speed ?? 'NORMAL') as TrafficSpeedLevel,
                    }))
                : [{ path: rawPath, speed: 'NORMAL' }];

            const staticMs = leg.staticDurationMillis ?? 60_000;
            const liveMs = leg.durationMillis ?? staticMs;

            return {
              path: rawPath,
              cumDistancesMeters,
              totalDistanceMeters,
              durationMillis: liveMs,
              staticDurationMillis: staticMs,
              speedSegments,
            };
          });

          const fullPath: LatLngPoint[] =
            primary.path && primary.path.length >= 2
              ? primary.path.map((p) => ({ lat: p.lat, lng: p.lng }))
              : mappedLegs.flatMap((leg) => leg.path);

          const totalDurationMillis =
            primary.durationMillis ??
            mappedLegs.reduce((acc, l) => acc + l.durationMillis, 0);
          const totalStaticDurationMillis =
            primary.staticDurationMillis ??
            mappedLegs.reduce((acc, l) => acc + l.staticDurationMillis, 0);

          const deltaMs = Math.max(0, totalDurationMillis - totalStaticDurationMillis);
          const liveTrafficDelayMinutes = Math.round(deltaMs / 60_000);
          const hasTrafficSlowdown = mappedLegs.some((leg) =>
            leg.speedSegments.some((seg) => seg.speed === 'SLOW' || seg.speed === 'TRAFFIC_JAM'),
          );

          const computed: ComputedBusRoute = {
            routeKey,
            fullPath,
            legs: mappedLegs,
            totalDurationMillis,
            totalStaticDurationMillis,
            liveTrafficDelayMinutes,
            hasTrafficSlowdown,
            isLiveGoogleTraffic: true,
          };

          routeCache[routeKey] = computed;
          return computed;
        })
        .catch(async (err) => {
          googleFailedCache[routeKey] = true;
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          return fetchOsrmRoadRoute(routeKey, coords);
        })
        .finally(() => {
          delete inFlightRequests[routeKey];
        });

      inFlightRequests[routeKey] = promise;
      return promise;
    };

    void fetchRoute().then((result) => {
      if (cancelled) return;
      setIsLoadingRoadRoute(false);
      if (result) {
        setRoadRoute(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [apiKey, routesLib, routeKey]);

  return { roadRoute, isLoadingRoadRoute };
}
