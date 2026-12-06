import { useEffect, useMemo, useRef, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { HomeView } from './components/HomeView';
import { LiveBusMap } from './components/LiveBusMap';
import { LiveNextBusHero, ManualBusCondition } from './components/LiveNextBusHero';
import { MetricsDashboard } from './components/MetricsDashboard';
import { OfflineIndicator } from './components/OfflineIndicator';
import { RouteHeader } from './components/RouteHeader';
import { StopsTimeline } from './components/StopsTimeline';
import {
  BUS_LINES,
  BusDirection,
  BusLine,
  BusVehicleStatus,
  computeScheduleSnapshot,
  detectTrafficSpeedOnLeg,
  findBestLineAndTrip,
  getAllUniqueStops,
  getInitialBusProgressMin,
  LineSearchResult,
  StopCatalogEntry,
} from './data/busLines';
import { useBusRoadRoute } from './hooks/useBusRoadRoute';
import { useRealTimeRatp } from './hooks/useRealTimeRatp';

interface TrackingWorkspaceProps {
  line: BusLine;
  activeLineIndex: number;
  currentDirIdx: 0 | 1;
  direction: BusDirection;
  departureStopIdx: number;
  destinationStopIdx: number;
  departureQuery: string;
  destinationQuery: string;
  resolvedDepartureName: string;
  resolvedDestinationName: string;
  stopCatalog: StopCatalogEntry[];
  searchResult: LineSearchResult;
  delayMinutes: number;
  delayReason: string;
  forceNightMode: boolean;
  useAdlam: boolean;
  searchHighlight: boolean;
  now: Date;
  onBackHome: () => void;
  onSelectLine: (nextIndex: number) => void;
  onToggleScript: () => void;
  onSwapDirection: () => void;
  onChangeDepartureQuery: (value: string) => void;
  onChangeDestinationQuery: (value: string) => void;
  onSwapTripStops: () => void;
  onSearchNextBus: () => void;
  onSelectTransferLeg: (lineIndex: number, depName: string, destName: string) => void;
  onCycleSimulation: (onResetManual?: () => void) => void;
  onResetSimulationAll: () => void;
}

function findSegmentProgress(
  progressMin: number,
  direction: BusDirection,
): { segIdx: number; segFraction: number } {
  const stops = direction.stops;
  if (stops.length < 2) {
    return { segIdx: 0, segFraction: 0 };
  }
  let segIdx = 0;
  for (let i = 0; i < stops.length - 1; i += 1) {
    if (progressMin >= stops[i].offsetMin && progressMin <= stops[i + 1].offsetMin) {
      segIdx = i;
      break;
    }
    if (progressMin > stops[i + 1].offsetMin) {
      segIdx = i;
    }
  }
  const fromStop = stops[segIdx];
  const toStop = stops[Math.min(segIdx + 1, stops.length - 1)];
  const spanMin = Math.max(0.25, toStop.offsetMin - fromStop.offsetMin);
  const segFraction = Math.max(0, Math.min(1, (progressMin - fromStop.offsetMin) / spanMin));
  return { segIdx, segFraction };
}

function TrackingWorkspace({
  line,
  activeLineIndex,
  currentDirIdx,
  direction,
  departureStopIdx,
  destinationStopIdx,
  departureQuery,
  destinationQuery,
  resolvedDepartureName,
  resolvedDestinationName,
  stopCatalog,
  searchResult,
  delayMinutes,
  delayReason,
  forceNightMode,
  useAdlam,
  searchHighlight,
  now,
  onBackHome,
  onSelectLine,
  onToggleScript,
  onSwapDirection,
  onChangeDepartureQuery,
  onChangeDestinationQuery,
  onSwapTripStops,
  onSearchNextBus,
  onSelectTransferLeg,
  onCycleSimulation,
  onResetSimulationAll,
}: TrackingWorkspaceProps) {
  const { roadRoute, isLoadingRoadRoute } = useBusRoadRoute(
    line.number,
    currentDirIdx,
    direction,
  );

  // Simulation test mode is OFF by default so we never show a fake moving bus
  const [isSimulationMode, setIsSimulationMode] = useState(false);

  const departureStopId = direction.stops[departureStopIdx]?.stopId ?? '';

  // Real-time IDFM PRIM departures via Netlify Function (/.netlify/functions/horaires)
  const { liveOverride } = useRealTimeRatp(
    departureStopId,
    line.number,
    resolvedDepartureName,
    direction.headsign,
    !isSimulationMode,
  );

  const routeKey = `${line.number}-${currentDirIdx}`;

  const [manualCondition, setManualCondition] = useState<ManualBusCondition>('auto');
  const [busRouteTimeMin, setBusRouteTimeMin] = useState<number>(() =>
    getInitialBusProgressMin(new Date(), direction, departureStopIdx, delayMinutes, line.number),
  );
  const [autoDwellRemainingSec, setAutoDwellRemainingSec] = useState(0);
  const [extraDelaySec, setExtraDelaySec] = useState(0);

  const manualConditionRef = useRef(manualCondition);
  const dwellRef = useRef(autoDwellRemainingSec);
  const lastDwelledStopIdxRef = useRef<number>(-1);
  const directionRef = useRef(direction);
  const roadRouteRef = useRef(roadRoute);
  const isNightRef = useRef(false);
  const isSimModeRef = useRef(isSimulationMode);

  manualConditionRef.current = manualCondition;
  dwellRef.current = autoDwellRemainingSec;
  directionRef.current = direction;
  roadRouteRef.current = roadRoute;
  isSimModeRef.current = isSimulationMode;

  // Reset stateful bus position and simulation when switching line or direction
  useEffect(() => {
    const initialMin = getInitialBusProgressMin(
      new Date(),
      directionRef.current,
      departureStopIdx,
      delayMinutes,
      line.number,
    );
    setBusRouteTimeMin(initialMin);
    setIsSimulationMode(false);
    setManualCondition('auto');
    setAutoDwellRemainingSec(0);
    setExtraDelaySec(0);
    dwellRef.current = 0;

    let initialPassedIdx = -1;
    directionRef.current.stops.forEach((s, idx) => {
      if (initialMin >= s.offsetMin) {
        initialPassedIdx = idx;
      }
    });
    lastDwelledStopIdxRef.current = initialPassedIdx;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  // Pre-compute theoretical snapshot to know whether service is currently closed
  const { segIdx, segFraction } = findSegmentProgress(busRouteTimeMin, direction);
  const trafficSpeedOnSegment = detectTrafficSpeedOnLeg(roadRoute.legs[segIdx], segFraction);

  const effectiveBusStatus: BusVehicleStatus =
    manualCondition !== 'auto'
      ? manualCondition
      : autoDwellRemainingSec > 0
        ? 'stop_dwell'
        : trafficSpeedOnSegment === 'TRAFFIC_JAM'
          ? 'traffic_jam'
          : 'moving';

  const scheduleDelayMinutes =
    delayMinutes + (isSimulationMode ? roadRoute.liveTrafficDelayMinutes : 0);
  const totalDelayMinutes = isSimulationMode
    ? scheduleDelayMinutes + Math.round(extraDelaySec / 60)
    : delayMinutes;

  const schedule = computeScheduleSnapshot(
    now,
    direction,
    departureStopIdx,
    destinationStopIdx,
    scheduleDelayMinutes,
    forceNightMode,
    isSimulationMode
      ? {
          busRouteTimeMin,
          busStatus: effectiveBusStatus,
          roadLegs: roadRoute.legs,
          trafficSpeedOnSegment,
        }
      : undefined,
    line.number,
    isSimulationMode ? null : liveOverride,
    roadRoute.legs,
  );

  isNightRef.current = schedule.isNightClosure;

  // Stateful 1-second kinematics loop ONLY runs when explicit Simulation Test Mode is turned on
  useEffect(() => {
    if (!isSimulationMode) return;

    const tick = window.setInterval(() => {
      if (isNightRef.current || !isSimModeRef.current) return;

      const activeCond = manualConditionRef.current;
      if (activeCond !== 'auto') {
        setExtraDelaySec((d) => d + 1);
        return;
      }

      if (dwellRef.current > 0) {
        const nextDwell = Math.max(0, dwellRef.current - 1);
        dwellRef.current = nextDwell;
        setAutoDwellRemainingSec(nextDwell);
        return;
      }

      const dir = directionRef.current;
      const road = roadRouteRef.current;
      const totalRouteMin = Math.max(1, dir.stops[dir.stops.length - 1]?.offsetMin ?? 20);

      setBusRouteTimeMin((prevMin) => {
        const currentSeg = findSegmentProgress(prevMin, dir);
        const speedLevel = detectTrafficSpeedOnLeg(
          road.legs[currentSeg.segIdx],
          currentSeg.segFraction,
        );

        let speedMultiplier = 1;
        if (speedLevel === 'TRAFFIC_JAM') {
          speedMultiplier = 0.2;
          setExtraDelaySec((d) => d + 0.8);
        } else if (speedLevel === 'SLOW') {
          speedMultiplier = 0.55;
          setExtraDelaySec((d) => d + 0.45);
        }

        const nextMin = prevMin + (1 / 60) * speedMultiplier;

        for (let i = 1; i < dir.stops.length - 1; i += 1) {
          const stopOffset = dir.stops[i].offsetMin;
          if (
            prevMin < stopOffset &&
            nextMin >= stopOffset &&
            lastDwelledStopIdxRef.current < i
          ) {
            lastDwelledStopIdxRef.current = i;
            dwellRef.current = 4;
            setAutoDwellRemainingSec(4);
            return stopOffset;
          }
        }

        if (nextMin >= totalRouteMin - 0.05) {
          lastDwelledStopIdxRef.current = -1;
          return 0;
        }
        return nextMin;
      });
    }, 1_000);

    return () => window.clearInterval(tick);
  }, [isSimulationMode]);

  const handleToggleSimulationMode = () => {
    if (isSimulationMode) {
      setIsSimulationMode(false);
      setManualCondition('auto');
      setAutoDwellRemainingSec(0);
      setExtraDelaySec(0);
      onResetSimulationAll();
    } else {
      const initialMin = getInitialBusProgressMin(
        new Date(),
        direction,
        departureStopIdx,
        delayMinutes,
        line.number,
      );
      setBusRouteTimeMin(initialMin);
      setManualCondition('auto');
      setAutoDwellRemainingSec(0);
      setExtraDelaySec(0);
      setIsSimulationMode(true);
    }
  };

  const effectiveDelayReason =
    isSimulationMode && manualCondition === 'red_light'
      ? 'Bus arrêté au feu rouge (test)'
      : isSimulationMode && manualCondition === 'roadworks'
        ? 'Travaux sur la chaussée (test)'
        : isSimulationMode && (manualCondition === 'traffic_jam' || roadRoute.hasTrafficSlowdown)
          ? 'Trafic ralenti (test)'
          : delayReason;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-8 space-y-6">
      {/* Top Showcase: Countdown + Map */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
        <div className="lg:col-span-6 flex flex-col">
          <LiveNextBusHero
            line={line}
            direction={direction}
            schedule={schedule}
            resolvedDepartureName={resolvedDepartureName}
            resolvedDestinationName={resolvedDestinationName}
            delayMinutes={totalDelayMinutes}
            now={now}
            useAdlam={useAdlam}
            isSimulationMode={isSimulationMode}
            manualCondition={manualCondition}
            isLiveGoogleTraffic={roadRoute.isLiveGoogleTraffic}
            hasTrafficSlowdown={roadRoute.hasTrafficSlowdown}
            onToggleSimulationMode={handleToggleSimulationMode}
            onChangeCondition={setManualCondition}
            onBackHome={onBackHome}
            onToggleScript={onToggleScript}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col">
          <LiveBusMap
            line={line}
            direction={direction}
            schedule={schedule}
            roadRoute={roadRoute}
            isLoadingRoadRoute={isLoadingRoadRoute}
            departureStopIdx={departureStopIdx}
            destinationStopIdx={destinationStopIdx}
            delayMinutes={totalDelayMinutes}
            useAdlam={useAdlam}
          />
        </div>
      </div>

      {/* Detailed Controls, Next 3 Buses, Search & Full Stops Timeline */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-7">
        <div className="space-y-4 lg:col-span-5">
          <RouteHeader
            lines={BUS_LINES}
            activeLineIndex={activeLineIndex}
            line={line}
            direction={direction}
            now={now}
            useAdlam={useAdlam}
            onBackHome={onBackHome}
            onSelectLine={onSelectLine}
            onToggleScript={onToggleScript}
            onSwapDirection={onSwapDirection}
          />

          <MetricsDashboard
            lines={BUS_LINES}
            line={line}
            direction={direction}
            schedule={schedule}
            departureQuery={departureQuery}
            destinationQuery={destinationQuery}
            resolvedDepartureName={resolvedDepartureName}
            resolvedDestinationName={resolvedDestinationName}
            stopCatalog={stopCatalog}
            searchResult={searchResult}
            delayMinutes={totalDelayMinutes}
            delayReason={effectiveDelayReason}
            forceNightMode={forceNightMode}
            useAdlam={useAdlam}
            searchHighlight={searchHighlight}
            onChangeDepartureQuery={onChangeDepartureQuery}
            onChangeDestinationQuery={onChangeDestinationQuery}
            onSelectDepartureSuggestion={onChangeDepartureQuery}
            onSelectDestinationSuggestion={onChangeDestinationQuery}
            onSwapTripStops={onSwapTripStops}
            onSearchNextBus={onSearchNextBus}
            onSelectTransferLeg={onSelectTransferLeg}
            onCycleSimulation={() =>
              onCycleSimulation(() => {
                setManualCondition('auto');
                setExtraDelaySec(0);
              })
            }
          />
        </div>

        <div className="lg:col-span-7">
          <StopsTimeline
            direction={direction}
            schedule={schedule}
            departureStopIdx={departureStopIdx}
            destinationStopIdx={destinationStopIdx}
            delayMinutes={totalDelayMinutes}
            accentColor={line.accentColor}
            useAdlam={useAdlam}
            onSelectDepartureStop={onChangeDepartureQuery}
            onSelectDestinationStop={onChangeDestinationQuery}
          />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [viewMode, setViewMode] = useState<'home' | 'tracking'>('home');
  const [useAdlam, setUseAdlam] = useState(true);
  const [preferredLineIndex, setPreferredLineIndex] = useState(0);
  const [manualDirIdx, setManualDirIdx] = useState<0 | 1>(0);

  const [departureQuery, setDepartureQuery] = useState('');
  const [destinationQuery, setDestinationQuery] = useState('');
  const [searchAttempted, setSearchAttempted] = useState(false);

  const [delayMinutes, setDelayMinutes] = useState(0);
  const [delayReason, setDelayReason] = useState('');
  const [forceNightMode, setForceNightMode] = useState(false);
  const [searchHighlight, setSearchHighlight] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const quotaBanner = quotaExceeded ? (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
    </div>
  ) : null;

  const stopCatalog = useMemo(() => getAllUniqueStops(BUS_LINES), []);

  const searchResult = useMemo(
    () =>
      findBestLineAndTrip(
        BUS_LINES,
        preferredLineIndex,
        departureQuery,
        destinationQuery,
      ),
    [preferredLineIndex, departureQuery, destinationQuery],
  );

  const activeLineIndex =
    searchResult.kind === 'direct' ? searchResult.lineIndex : preferredLineIndex;
  const line = BUS_LINES[activeLineIndex];
  const currentDirIdx: 0 | 1 =
    searchResult.kind === 'direct' ? searchResult.dirIdx : manualDirIdx;
  const direction = line.directions[currentDirIdx];

  const departureStopIdx =
    searchResult.kind === 'direct' ? searchResult.departureIdx : 0;
  const destinationStopIdx =
    searchResult.kind === 'direct'
      ? searchResult.destinationIdx
      : direction.stops.length - 1;

  const resolvedDepartureName =
    searchResult.kind === 'direct'
      ? searchResult.departureName
      : direction.stops[departureStopIdx].name;
  const resolvedDestinationName =
    searchResult.kind === 'direct'
      ? searchResult.destinationName
      : direction.stops[destinationStopIdx].name;

  const openTrackingAtTop = () => {
    setViewMode('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLine = (nextIndex: number) => {
    const nextLine = BUS_LINES[nextIndex];
    const nextStops = nextLine.directions[0].stops;
    setPreferredLineIndex(nextIndex);
    setManualDirIdx(0);
    setDepartureQuery(nextStops[0].name);
    setDestinationQuery(nextStops[nextStops.length - 1].name);
    setSearchAttempted(false);
    openTrackingAtTop();
  };

  const handleSwapDirection = () => {
    const nextDirIdx: 0 | 1 = currentDirIdx === 0 ? 1 : 0;
    const nextStops = line.directions[nextDirIdx].stops;
    setManualDirIdx(nextDirIdx);
    setPreferredLineIndex(activeLineIndex);
    setDepartureQuery(nextStops[0].name);
    setDestinationQuery(nextStops[nextStops.length - 1].name);
  };

  const handleSwapTripStops = () => {
    setDepartureQuery(destinationQuery);
    setDestinationQuery(departureQuery);
  };

  const handleSearchNextBus = () => {
    setSearchAttempted(true);
    setNow(new Date());

    if (searchResult.kind === 'direct') {
      setPreferredLineIndex(searchResult.lineIndex);
      setDepartureQuery(searchResult.departureName);
      setDestinationQuery(searchResult.destinationName);
      openTrackingAtTop();
      setSearchHighlight(true);
      window.setTimeout(() => {
        setSearchHighlight(false);
      }, 900);
    }
  };

  const handleQuickTrip = (depName: string, destName: string) => {
    const match = findBestLineAndTrip(BUS_LINES, preferredLineIndex, depName, destName);
    if (match.kind === 'direct') {
      setPreferredLineIndex(match.lineIndex);
      setDepartureQuery(match.departureName);
      setDestinationQuery(match.destinationName);
      setSearchAttempted(false);
      openTrackingAtTop();
    }
  };

  const handleSelectTransferLeg = (
    lineIndex: number,
    depName: string,
    destName: string,
  ) => {
    setPreferredLineIndex(lineIndex);
    setDepartureQuery(depName);
    setDestinationQuery(destName);
    setSearchAttempted(false);
    openTrackingAtTop();
    setSearchHighlight(true);
    window.setTimeout(() => {
      setSearchHighlight(false);
    }, 900);
  };

  const handleCycleSimulation = (onResetManual?: () => void) => {
    if (!forceNightMode && delayMinutes === 0) {
      setDelayMinutes(4);
      setDelayReason('Ralentissement circulation secteur Trois Communes');
    } else if (!forceNightMode && delayMinutes === 4) {
      setDelayMinutes(9);
      setDelayReason(`Trafic dense vers ${direction.headsign}`);
    } else if (!forceNightMode && delayMinutes === 9) {
      setDelayMinutes(0);
      setDelayReason('');
      setForceNightMode(true);
    } else {
      setForceNightMode(false);
      setDelayMinutes(0);
      setDelayReason('');
      onResetManual?.();
    }
  };

  if (viewMode === 'home') {
    return (
      <>
        {quotaBanner}
        <HomeView
          lines={BUS_LINES}
          now={now}
          useAdlam={useAdlam}
          departureQuery={departureQuery}
          destinationQuery={destinationQuery}
          stopCatalog={stopCatalog}
          searchResult={searchResult}
          searchAttempted={searchAttempted}
          onToggleScript={() => setUseAdlam((prev) => !prev)}
          onChangeDepartureQuery={(val) => {
            setDepartureQuery(val);
            setSearchAttempted(false);
          }}
          onChangeDestinationQuery={(val) => {
            setDestinationQuery(val);
            setSearchAttempted(false);
          }}
          onSwapTripStops={handleSwapTripStops}
          onSubmitSearch={handleSearchNextBus}
          onOpenLine={handleSelectLine}
          onQuickTrip={handleQuickTrip}
          onSelectTransferLeg={handleSelectTransferLeg}
        />
        <OfflineIndicator useAdlam={useAdlam} />
      </>
    );
  }

  const workspace = (
    <TrackingWorkspace
      line={line}
      activeLineIndex={activeLineIndex}
      currentDirIdx={currentDirIdx}
      direction={direction}
      departureStopIdx={departureStopIdx}
      destinationStopIdx={destinationStopIdx}
      departureQuery={departureQuery}
      destinationQuery={destinationQuery}
      resolvedDepartureName={resolvedDepartureName}
      resolvedDestinationName={resolvedDestinationName}
      stopCatalog={stopCatalog}
      searchResult={searchResult}
      delayMinutes={delayMinutes}
      delayReason={delayReason}
      forceNightMode={forceNightMode}
      useAdlam={useAdlam}
      searchHighlight={searchHighlight}
      now={now}
      onBackHome={() => {
        setSearchAttempted(false);
        setViewMode('home');
      }}
      onSelectLine={handleSelectLine}
      onToggleScript={() => setUseAdlam((prev) => !prev)}
      onSwapDirection={handleSwapDirection}
      onChangeDepartureQuery={setDepartureQuery}
      onChangeDestinationQuery={setDestinationQuery}
      onSwapTripStops={handleSwapTripStops}
      onSearchNextBus={handleSearchNextBus}
      onSelectTransferLeg={handleSelectTransferLeg}
      onCycleSimulation={handleCycleSimulation}
      onResetSimulationAll={() => {
        setForceNightMode(false);
        setDelayMinutes(0);
        setDelayReason('');
      }}
    />
  );

  return (
    <div className="min-h-screen bg-[#070b10] text-slate-50">
      {quotaBanner}
      {apiKey ? (
        <APIProvider
          apiKey={apiKey}
          libraries={['marker', 'routes']}
          language="fr"
          region="FR"
        >
          {workspace}
        </APIProvider>
      ) : (
        workspace
      )}
      <OfflineIndicator useAdlam={useAdlam} />
    </div>
  );
}
