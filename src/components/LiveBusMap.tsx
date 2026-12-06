import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  ColorScheme,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Bus, Construction, LocateFixed, Maximize2, OctagonAlert } from 'lucide-react';
import {
  addMinutes,
  BusDirection,
  BusLine,
  BusStop,
  formatClockTime,
  formatScriptDigits,
  getStopCoordinate,
  LatLngPoint,
  ScheduleSnapshot,
} from '../data/busLines';
import { ComputedBusRoute } from '../hooks/useBusRoadRoute';
import { getStrings } from '../i18n/translations';
import { LeafletBusMap } from './LeafletBusMap';

interface LiveBusMapProps {
  line: BusLine;
  direction: BusDirection;
  schedule: ScheduleSnapshot;
  roadRoute: ComputedBusRoute;
  isLoadingRoadRoute: boolean;
  departureStopIdx: number;
  destinationStopIdx: number;
  delayMinutes: number;
  useAdlam: boolean;
}

interface RouteOverlayControllerProps {
  routeKey: string;
  roadRoute: ComputedBusRoute;
  departureStopIdx: number;
  destinationStopIdx: number;
  accentColor: string;
  followBus: boolean;
  liveBusPosition: LatLngPoint | null;
  fitTrigger: number;
}

function RouteOverlayController({
  routeKey,
  roadRoute,
  departureStopIdx,
  destinationStopIdx,
  accentColor,
  followBus,
  liveBusPosition,
  fitTrigger,
}: RouteOverlayControllerProps) {
  const map = useMap();
  const coreLib = useMapsLibrary('core');
  const mapsLib = useMapsLibrary('maps');

  const fullLineRef = useRef<google.maps.Polyline | null>(null);
  const tripLineRef = useRef<google.maps.Polyline | null>(null);
  const trafficLinesRef = useRef<google.maps.Polyline[]>([]);

  const roadRouteRef = useRef(roadRoute);
  const accentColorRef = useRef(accentColor);
  const depIdxRef = useRef(departureStopIdx);
  const destIdxRef = useRef(destinationStopIdx);

  roadRouteRef.current = roadRoute;
  accentColorRef.current = accentColor;
  depIdxRef.current = departureStopIdx;
  destIdxRef.current = destinationStopIdx;

  // Draw road-following polylines and live Google Traffic overlays imperatively via refs
  const overlayVersionKey = `${routeKey}-${roadRoute.isLiveGoogleTraffic ? 'live' : 'base'}-${departureStopIdx}-${destinationStopIdx}`;

  useEffect(() => {
    if (!map || !mapsLib || !coreLib) return;

    const currentRoad = roadRouteRef.current;
    const tripLegs = currentRoad.legs.slice(depIdxRef.current, destIdxRef.current);
    const tripPath =
      tripLegs.length > 0
        ? tripLegs.flatMap((leg) => leg.path)
        : currentRoad.fullPath;

    if (!fullLineRef.current) {
      fullLineRef.current = new mapsLib.Polyline({
        map,
        geodesic: false,
        strokeColor: '#64748b',
        strokeOpacity: 0.4,
        strokeWeight: 4,
        zIndex: 1,
      });
    }

    if (!tripLineRef.current) {
      tripLineRef.current = new mapsLib.Polyline({
        map,
        geodesic: false,
        strokeColor: accentColorRef.current,
        strokeOpacity: 0.92,
        strokeWeight: 6,
        zIndex: 2,
      });
    }

    fullLineRef.current.setPath(currentRoad.fullPath);
    tripLineRef.current.setOptions({
      path: tripPath,
      strokeColor: accentColorRef.current,
    });

    // Clear previous traffic overlay polylines
    trafficLinesRef.current.forEach((poly) => poly.setMap(null));
    trafficLinesRef.current = [];

    // Overlay real Google Traffic SLOW / TRAFFIC_JAM intervals on the road
    if (currentRoad.isLiveGoogleTraffic) {
      for (const leg of currentRoad.legs) {
        for (const seg of leg.speedSegments) {
          if (seg.speed === 'SLOW' || seg.speed === 'TRAFFIC_JAM') {
            const trafficPoly = new mapsLib.Polyline({
              map,
              path: seg.path,
              geodesic: false,
              strokeColor: seg.speed === 'TRAFFIC_JAM' ? '#ef4444' : '#f59e0b',
              strokeOpacity: 0.95,
              strokeWeight: 6,
              zIndex: 3,
            });
            trafficLinesRef.current.push(trafficPoly);
          }
        }
      }
    }

    const bounds = new coreLib.LatLngBounds();
    const fitTargets = tripPath.length >= 2 ? tripPath : currentRoad.fullPath;
    for (const pt of fitTargets) {
      bounds.extend(pt);
    }
    if (!bounds.isEmpty()) {
      map.fitBounds(bounds, { top: 52, right: 44, bottom: 52, left: 44 });
    }
  }, [map, coreLib, mapsLib, overlayVersionKey, fitTrigger]);

  useEffect(() => {
    return () => {
      fullLineRef.current?.setMap(null);
      tripLineRef.current?.setMap(null);
      trafficLinesRef.current.forEach((poly) => poly.setMap(null));
      fullLineRef.current = null;
      tripLineRef.current = null;
      trafficLinesRef.current = [];
    };
  }, []);

  const busLat = liveBusPosition?.lat ?? null;
  const busLng = liveBusPosition?.lng ?? null;
  useEffect(() => {
    if (!map || !followBus || busLat === null || busLng === null) return;
    map.panTo({ lat: busLat, lng: busLng });
  }, [map, followBus, busLat, busLng]);

  return null;
}

interface StopMarkerItemProps {
  stop: BusStop;
  position: LatLngPoint;
  isDeparture: boolean;
  isDestination: boolean;
  isInTrip: boolean;
  accentColor: string;
  passageTime: Date;
  useAdlam: boolean;
  isOpen: boolean;
  onSelect: () => void;
  onClose: () => void;
}

function StopMarkerItem({
  stop,
  position,
  isDeparture,
  isDestination,
  isInTrip,
  accentColor,
  passageTime,
  useAdlam,
  isOpen,
  onSelect,
  onClose,
}: StopMarkerItemProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const t = getStrings(useAdlam);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={stop.name}
        zIndex={isDeparture || isDestination ? 50 : isInTrip ? 20 : 10}
        onClick={onSelect}
      >
        {isDeparture ? (
          <div className="flex flex-col items-center">
            <div className="mb-1 rounded-md bg-emerald-500 px-2 py-0.5 text-[10px] font-extrabold text-slate-950 shadow-md whitespace-nowrap">
              <span className={useAdlam ? 'adlam-text' : ''}>{t.tagDeparture}</span>
            </div>
            <div className="h-4 w-4 rounded-full border-[3px] border-white bg-emerald-400 shadow-lg ring-4 ring-emerald-400/35" />
          </div>
        ) : isDestination ? (
          <div className="flex flex-col items-center">
            <div
              className="mb-1 rounded-md px-2 py-0.5 text-[10px] font-extrabold shadow-md whitespace-nowrap"
              style={{ backgroundColor: accentColor, color: '#04131c' }}
            >
              <span className={useAdlam ? 'adlam-text' : ''}>{t.tagDestination}</span>
            </div>
            <div
              className="h-4 w-4 rounded-full border-[3px] border-white shadow-lg ring-4 ring-sky-400/35"
              style={{ backgroundColor: accentColor }}
            />
          </div>
        ) : (
          <div
            className="h-3 w-3 rounded-full border-2 shadow-sm transition-transform hover:scale-125"
            style={{
              backgroundColor: isInTrip ? '#090d12' : '#1e293b',
              borderColor: isInTrip ? accentColor : '#64748b',
            }}
          />
        )}
      </AdvancedMarker>

      {isOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={240} onCloseClick={onClose}>
          <div className="p-1 text-slate-900">
            <div className="text-xs font-extrabold text-slate-950">{stop.name}</div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-bold text-sky-700">
              <span className={useAdlam ? 'adlam-text' : ''}>{t.passagePrefix}:</span>
              <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                {formatClockTime(passageTime, useAdlam)}
              </span>
            </div>
            {stop.connections.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {stop.connections.slice(0, 5).map((conn) => (
                  <span
                    key={conn}
                    className={`rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-800 ${
                      useAdlam ? 'adlam-num' : ''
                    }`}
                  >
                    {formatScriptDigits(conn, useAdlam)}
                  </span>
                ))}
              </div>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapStatusOverlay({
  useAdlam,
  onFallback,
}: {
  useAdlam: boolean;
  onFallback: () => void;
}) {
  const status = useApiLoadingStatus();
  const t = getStrings(useAdlam);

  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      onFallback();
    }
  }, [status, onFallback]);

  if (status === APILoadingStatus.LOADED) return null;

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#090e15]/75 p-4 text-center">
      <span dir={useAdlam ? 'rtl' : 'ltr'} className={`text-xs font-semibold text-slate-300 ${useAdlam ? 'adlam-text' : ''}`}>
        {t.mapLoadingText}
      </span>
    </div>
  );
}

export function LiveBusMap({
  line,
  direction,
  schedule,
  roadRoute,
  isLoadingRoadRoute,
  departureStopIdx,
  destinationStopIdx,
  delayMinutes,
  useAdlam,
}: LiveBusMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const t = getStrings(useAdlam);

  const [followBus, setFollowBus] = useState(true);
  const [fitTrigger, setFitTrigger] = useState(0);
  const [openStopIndex, setOpenStopIndex] = useState<number | null>(null);
  const [useLeafletFallback, setUseLeafletFallback] = useState(false);

  const defaultCenter = useMemo(
    () => getStopCoordinate(direction.stops[departureStopIdx]?.name ?? direction.origin),
    [direction.stops, departureStopIdx, direction.origin],
  );

  const routeKey = `${line.number}-${direction.origin}-${direction.headsign}`;

  useEffect(() => {
    setOpenStopIndex(null);
  }, [routeKey]);

  useEffect(() => {
    const handleQuota = () => setUseLeafletFallback(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const {
    dataSourceMode,
    liveVehiclePresent,
    isNightClosure,
    nextTerminusDeparture,
    liveBusPosition,
    liveBusCurrentStopName,
    liveBusNextStopName,
    liveBusStatus,
    liveBusSpeedKmh,
  } = schedule;

  const isStoppedObstacle =
    liveBusStatus === 'red_light' ||
    liveBusStatus === 'traffic_jam' ||
    liveBusStatus === 'roadworks';

  const hasBusOnMap = !isNightClosure && liveVehiclePresent && liveBusPosition !== null;

  return (
    <section
      aria-label={hasBusOnMap ? t.liveMapTitle : t.routeMapTitle}
      className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d141e] h-full"
    >
      {/* Map Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#0c1118] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            {hasBusOnMap && !isStoppedObstacle && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                isNightClosure || liveBusStatus === 'red_light'
                  ? 'bg-red-500'
                  : isStoppedObstacle
                    ? 'bg-amber-400'
                    : hasBusOnMap
                      ? 'bg-emerald-500'
                      : 'bg-sky-400'
              }`}
            />
          </span>
          <h2
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-xs sm:text-sm font-bold text-slate-100 truncate ${
              useAdlam ? 'adlam-text' : ''
            }`}
          >
            {hasBusOnMap ? t.liveMapTitle : t.routeMapTitle}
          </h2>
          {dataSourceMode === 'simulation' && (
            <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-200 whitespace-nowrap">
              {t.simulationBadge}
            </span>
          )}
          {isLoadingRoadRoute && (
            <span className="text-[10px] font-semibold text-sky-400">...</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {!isNightClosure && liveBusPosition && (
            <button
              type="button"
              onClick={() => setFollowBus((prev) => !prev)}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                followBus
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                  : 'border-white/15 bg-[#17202e] text-slate-200 hover:border-sky-400/50'
              }`}
            >
              <LocateFixed className="h-3.5 w-3.5 shrink-0" />
              <span className={useAdlam ? 'adlam-text' : ''}>{t.followBusButton}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setFollowBus(false);
              setFitTrigger((n) => n + 1);
            }}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#17202e] px-2.5 py-1 text-xs font-bold text-slate-200 transition-colors hover:border-sky-400/50 cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span className={useAdlam ? 'adlam-text' : ''}>{t.fitRouteButton}</span>
          </button>
        </div>
      </div>

      {/* Map Container (Explicit Height Required) */}
      <div className="relative h-[360px] sm:h-[420px] lg:h-[460px] w-full flex-1 bg-[#090e15]">
        {!apiKey || useLeafletFallback ? (
          <LeafletBusMap
            line={line}
            direction={direction}
            schedule={schedule}
            roadRoute={roadRoute}
            departureStopIdx={departureStopIdx}
            destinationStopIdx={destinationStopIdx}
            delayMinutes={delayMinutes}
            useAdlam={useAdlam}
            followBus={followBus}
            fitTrigger={fitTrigger}
          />
        ) : (
          <>
            <MapStatusOverlay
              useAdlam={useAdlam}
              onFallback={() => setUseLeafletFallback(true)}
            />
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={defaultCenter}
              defaultZoom={13}
              colorScheme={ColorScheme.DARK}
              gestureHandling="greedy"
              streetViewControl={false}
              mapTypeControl={false}
              fullscreenControl={true}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="h-full w-full"
            >
              <RouteOverlayController
                routeKey={routeKey}
                roadRoute={roadRoute}
                departureStopIdx={departureStopIdx}
                destinationStopIdx={destinationStopIdx}
                accentColor={line.accentColor}
                followBus={followBus}
                liveBusPosition={liveBusPosition}
                fitTrigger={fitTrigger}
              />

              {direction.stops.map((stop, idx) => {
                const pos = getStopCoordinate(stop.name);
                const passageTime = addMinutes(
                  nextTerminusDeparture,
                  stop.offsetMin + delayMinutes,
                );
                return (
                  <StopMarkerItem
                    key={`${stop.name}-${idx}`}
                    stop={stop}
                    position={pos}
                    isDeparture={idx === departureStopIdx}
                    isDestination={idx === destinationStopIdx}
                    isInTrip={idx >= departureStopIdx && idx <= destinationStopIdx}
                    accentColor={line.accentColor}
                    passageTime={passageTime}
                    useAdlam={useAdlam}
                    isOpen={openStopIndex === idx}
                    onSelect={() => setOpenStopIndex((curr) => (curr === idx ? null : idx))}
                    onClose={() => setOpenStopIndex(null)}
                  />
                );
              })}

              {/* Real-Time Road-Following Bus Marker (physically freezes when stopped) */}
              {!isNightClosure && liveBusPosition && (
                <AdvancedMarker
                  position={liveBusPosition}
                  title={`${t.busWord} ${line.number} — ${liveBusCurrentStopName} ➔ ${liveBusNextStopName}`}
                  zIndex={999}
                >
                  <div className="relative flex flex-col items-center">
                    {isStoppedObstacle && (
                      <div
                        className={`mb-1 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-extrabold shadow-lg whitespace-nowrap ${
                          liveBusStatus === 'red_light'
                            ? 'bg-red-500 text-white'
                            : 'bg-amber-400 text-slate-950'
                        }`}
                      >
                        {liveBusStatus === 'red_light' ? (
                          <OctagonAlert className="h-3 w-3 shrink-0" />
                        ) : liveBusStatus === 'roadworks' ? (
                          <Construction className="h-3 w-3 shrink-0" />
                        ) : null}
                        <span className={useAdlam ? 'adlam-text' : ''}>
                          {liveBusStatus === 'red_light'
                            ? t.btnRedLight
                            : liveBusStatus === 'roadworks'
                              ? t.btnRoadworks
                              : t.btnTrafficJam}
                        </span>
                      </div>
                    )}

                    <div className="relative flex items-center justify-center">
                      {!isStoppedObstacle && (
                        <span
                          className="absolute h-11 w-11 rounded-full animate-ping opacity-45"
                          style={{ backgroundColor: line.accentColor }}
                        />
                      )}
                      <div
                        className={`relative flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-xs font-extrabold shadow-xl ${
                          isStoppedObstacle ? 'border-amber-300 ring-4 ring-red-500/40' : 'border-white'
                        }`}
                        style={{ backgroundColor: line.accentColor, color: line.badgeTextColor }}
                      >
                        <Bus className="h-3.5 w-3.5 stroke-[2.5]" />
                        <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                          {formatScriptDigits(line.number, useAdlam)}
                        </span>
                        <span className="text-[10px] opacity-85">
                          <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                            {formatScriptDigits(liveBusSpeedKmh, useAdlam)}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </AdvancedMarker>
              )}
            </GoogleMap>
          </>
        )}
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b1017] px-4 py-2.5 text-[11px] text-slate-300">
        <div className="flex flex-wrap items-center gap-3.5">
          {hasBusOnMap && (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-flex h-4 w-4 items-center justify-center rounded-full"
                style={{ backgroundColor: line.accentColor, color: line.badgeTextColor }}
              >
                <Bus className="h-2.5 w-2.5" />
              </span>
              <span className={useAdlam ? 'adlam-text' : ''}>{t.mapLegendBus}</span>
            </span>
          )}

          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30" />
            <span className={useAdlam ? 'adlam-text' : ''}>{t.mapLegendDeparture}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full ring-2 ring-white/25"
              style={{ backgroundColor: line.accentColor }}
            />
            <span className={useAdlam ? 'adlam-text' : ''}>{t.mapLegendDestination}</span>
          </span>

          {roadRoute.isLiveGoogleTraffic && (
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <span className="h-2 w-4 rounded-full bg-gradient-to-r from-amber-400 to-red-500" />
              <span className={useAdlam ? 'adlam-text' : ''}>{t.btnTrafficJam}</span>
            </span>
          )}
        </div>

        {!isNightClosure && (
          <span className="text-slate-400 truncate max-w-full">
            <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
              {hasBusOnMap
                ? t.betweenStopsLabel(liveBusCurrentStopName, liveBusNextStopName)
                : t.noBusLiveNotice}
            </span>
          </span>
        )}
      </div>
    </section>
  );
}
