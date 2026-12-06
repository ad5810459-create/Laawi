import { useCallback, useEffect, useState } from 'react';
import { LatLngPoint, RealTimeRatpOverride } from '../data/busLines';

interface HorairesApiDeparture {
  expectedTimeIso: string;
  aimedTimeIso?: string;
  destinationName?: string;
  status?: string;
  vehicleAtStop?: boolean;
  vehicleLocation?: LatLngPoint | null;
}

interface HorairesApiResponse {
  available?: boolean;
  reason?: string;
  monitoringRef?: string;
  departures?: HorairesApiDeparture[];
}

export interface RealTimeRatpState {
  isLiveRatp: boolean;
  liveOverride: RealTimeRatpOverride | null;
  primStatusReason: string | null;
  monitoringRef: string | null;
  lastUpdatedAt: Date | null;
  isLoading: boolean;
  refresh: () => void;
}

export function useRealTimeRatp(
  stopId: string,
  lineNumber: string,
  departureStopName: string,
  directionHeadsign: string,
  enabled: boolean,
): RealTimeRatpState {
  const [state, setState] = useState<Omit<RealTimeRatpState, 'refresh'>>({
    isLiveRatp: false,
    liveOverride: null,
    primStatusReason: null,
    monitoringRef: null,
    lastUpdatedAt: null,
    isLoading: false,
  });

  const [refreshTick, setRefreshTick] = useState(0);

  const refresh = useCallback(() => {
    setRefreshTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!enabled || !lineNumber || (!stopId && !departureStopName)) {
      setState({
        isLiveRatp: false,
        liveOverride: null,
        primStatusReason: null,
        monitoringRef: null,
        lastUpdatedAt: null,
        isLoading: false,
      });
      return;
    }

    let cancelled = false;

    const fetchDepartures = async () => {
      if (!cancelled) {
        setState((prev) => ({ ...prev, isLoading: true }));
      }

      try {
        const params = new URLSearchParams();
        if (stopId) {
          params.set('stopId', stopId);
        }
        params.set('line', lineNumber);
        if (departureStopName) {
          params.set('stop', departureStopName);
        }
        if (directionHeadsign) {
          params.set('headsign', directionHeadsign);
        }

        const res = await fetch(`/.netlify/functions/horaires?${params.toString()}`);
        if (!res.ok) {
          if (!cancelled) {
            setState({
              isLiveRatp: false,
              liveOverride: null,
              primStatusReason: `HTTP_${res.status}`,
              monitoringRef: stopId || null,
              lastUpdatedAt: null,
              isLoading: false,
            });
          }
          return;
        }

        const contentType = res.headers.get('content-type') ?? '';
        if (!contentType.includes('application/json')) {
          if (!cancelled) {
            setState({
              isLiveRatp: false,
              liveOverride: null,
              primStatusReason: 'NO_RELAY_SERVER',
              monitoringRef: stopId || null,
              lastUpdatedAt: null,
              isLoading: false,
            });
          }
          return;
        }

        const data = (await res.json()) as HorairesApiResponse;
        if (cancelled) return;

        if (data.available && Array.isArray(data.departures) && data.departures.length > 0) {
          const valid = data.departures
            .map((d) => ({
              expectedTime: new Date(d.expectedTimeIso),
              status: d.status,
              destinationName: d.destinationName,
              vehicleAtStop: Boolean(d.vehicleAtStop),
              vehicleLocation:
                d.vehicleLocation &&
                typeof d.vehicleLocation.lat === 'number' &&
                typeof d.vehicleLocation.lng === 'number'
                  ? d.vehicleLocation
                  : null,
            }))
            .filter((d) => !Number.isNaN(d.expectedTime.getTime()));

          if (valid.length > 0) {
            setState({
              isLiveRatp: true,
              liveOverride: { departures: valid },
              primStatusReason: data.reason ?? 'OK',
              monitoringRef: data.monitoringRef ?? (stopId || null),
              lastUpdatedAt: new Date(),
              isLoading: false,
            });
            return;
          }
        }

        setState({
          isLiveRatp: false,
          liveOverride: null,
          primStatusReason: data.reason ?? 'NO_UPCOMING_VISITS',
          monitoringRef: data.monitoringRef ?? (stopId || null),
          lastUpdatedAt: new Date(),
          isLoading: false,
        });
      } catch {
        if (!cancelled) {
          setState({
            isLiveRatp: false,
            liveOverride: null,
            primStatusReason: 'NETWORK_ERROR',
            monitoringRef: stopId || null,
            lastUpdatedAt: null,
            isLoading: false,
          });
        }
      }
    };

    fetchDepartures();
    const poll = window.setInterval(fetchDepartures, 20_000);

    return () => {
      cancelled = true;
      window.clearInterval(poll);
    };
  }, [stopId, lineNumber, departureStopName, directionHeadsign, enabled, refreshTick]);

  return {
    ...state,
    refresh,
  };
}
