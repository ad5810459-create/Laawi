import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bus,
  Clock,
  Construction,
  Languages,
  MapPin,
  Moon,
  Navigation,
  OctagonAlert,
  Play,
  TrafficCone,
} from 'lucide-react';
import {
  BusDirection,
  BusLine,
  BusVehicleStatus,
  formatClockTime,
  formatCountdownClock,
  formatScriptDigits,
  ScheduleSnapshot,
} from '../data/busLines';
import { getStrings } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';

export type ManualBusCondition = 'auto' | 'red_light' | 'traffic_jam' | 'roadworks';

interface LiveNextBusHeroProps {
  line: BusLine;
  direction: BusDirection;
  schedule: ScheduleSnapshot;
  resolvedDepartureName: string;
  resolvedDestinationName: string;
  delayMinutes: number;
  now: Date;
  useAdlam: boolean;
  isSimulationMode: boolean;
  manualCondition: ManualBusCondition;
  isLiveGoogleTraffic: boolean;
  hasTrafficSlowdown: boolean;
  onToggleSimulationMode: () => void;
  onChangeCondition: (cond: ManualBusCondition) => void;
  onBackHome: () => void;
  onToggleScript: () => void;
}

function getStatusDisplay(status: BusVehicleStatus, t: ReturnType<typeof getStrings>) {
  switch (status) {
    case 'red_light':
      return {
        label: t.statusRedLight,
        badgeClass: 'border-red-500/50 bg-red-500/15 text-red-300',
        isStopped: true,
      };
    case 'traffic_jam':
      return {
        label: t.statusTrafficJam,
        badgeClass: 'border-amber-500/50 bg-amber-500/15 text-amber-200',
        isStopped: true,
      };
    case 'roadworks':
      return {
        label: t.statusRoadworks,
        badgeClass: 'border-orange-500/50 bg-orange-500/15 text-orange-200',
        isStopped: true,
      };
    case 'stop_dwell':
      return {
        label: t.statusStopDwell,
        badgeClass: 'border-sky-400/45 bg-sky-400/15 text-sky-200',
        isStopped: true,
      };
    default:
      return {
        label: t.statusMoving,
        badgeClass: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
        isStopped: false,
      };
  }
}

export function LiveNextBusHero({
  line,
  direction,
  schedule,
  resolvedDepartureName,
  resolvedDestinationName,
  delayMinutes,
  now,
  useAdlam,
  isSimulationMode,
  manualCondition,
  isLiveGoogleTraffic,
  hasTrafficSlowdown,
  onToggleSimulationMode,
  onChangeCondition,
  onBackHome,
  onToggleScript,
}: LiveNextBusHeroProps) {
  const t = getStrings(useAdlam);

  const {
    dataSourceMode,
    liveVehiclePresent,
    isNightClosure,
    nextTerminusDeparture,
    passageAtDeparture,
    waitMinutesPart,
    waitSecondsPart,
    waitRemainingSeconds,
    waitProgressRatio,
    tripDurationMinutes,
    stopsCount,
    arrivalAtDestination,
    liveBusCurrentStopName,
    liveBusNextStopName,
    liveBusStatus,
    liveBusSpeedKmh,
  } = schedule;

  const isImminent = !isNightClosure && waitRemainingSeconds <= 45;
  const statusDisplay = getStatusDisplay(liveBusStatus, t);
  const isLiveRatp = dataSourceMode === 'live_ratp';

  return (
    <section
      aria-label={t.countdownBannerTitle}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d141e] p-5 sm:p-6 flex flex-col justify-between"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: line.accentColor }}
      />

      {/* Top Navigation Strip */}
      <div className="relative flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#17202e] px-3 py-1.5 text-xs font-bold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-sky-400 shrink-0" />
            <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
              {t.newSearchButton}
            </span>
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
            {isLiveRatp ? (
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-65" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            ) : (
              <Clock className="h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
            )}
            <span className={`text-sm font-bold text-slate-100 ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}>
              {formatClockTime(now, useAdlam)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <PWAInstallButton useAdlam={useAdlam} />
          <button
            type="button"
            onClick={onToggleScript}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-[#17202e] px-3.5 py-1.5 text-xs font-bold text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-[#1e2a3c] cursor-pointer whitespace-nowrap shrink-0"
            aria-label={t.scriptToggleAria}
          >
            <Languages className="h-4 w-4 text-sky-400 shrink-0" />
            <span className={useAdlam ? 'adlam-num' : ''}>{t.scriptToggleLabel}</span>
          </button>
        </div>
      </div>

      {/* Route Identity Row */}
      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex h-12 min-w-[68px] shrink-0 items-center justify-center rounded-xl px-3 text-2xl font-extrabold shadow-md"
            style={{ backgroundColor: line.accentColor, color: line.badgeTextColor }}
          >
            <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
              {formatScriptDigits(line.number, useAdlam)}
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>{line.city} · {line.operator}</span>
              {isLiveGoogleTraffic && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className={hasTrafficSlowdown ? 'text-amber-300' : 'text-emerald-400'}>
                    {hasTrafficSlowdown ? t.liveTrafficSlowLabel : t.liveStreetRouteLabel}
                  </span>
                </>
              )}
            </div>
            <div className="truncate text-sm sm:text-base font-extrabold text-white">
              <span style={{ color: line.accentColor }} aria-hidden="true">➔ </span>
              {direction.headsign}
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#141c28] px-3 py-1.5 text-xs font-bold text-slate-200 max-w-full">
          <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
          <span className="truncate max-w-[130px] sm:max-w-[170px] text-emerald-300">
            {resolvedDepartureName}
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          <span className="truncate max-w-[130px] sm:max-w-[170px] text-sky-300">
            {resolvedDestinationName}
          </span>
        </div>
      </div>

      {/* GIANT LIVE COUNTDOWN DISPLAY */}
      <div className="relative my-4 rounded-2xl border border-white/10 bg-[#080d14] px-4 py-5 sm:px-6 sm:py-6 text-center">
        {!isNightClosure && (
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            {dataSourceMode === 'theoretical' && (
              <span
                dir={useAdlam ? 'rtl' : 'ltr'}
                className={`inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1 text-xs font-bold text-sky-200 ${
                  useAdlam ? 'adlam-text' : ''
                }`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>{t.theoreticalBadge}</span>
              </span>
            )}

            {dataSourceMode === 'live_ratp' && (
              <>
                <span
                  dir={useAdlam ? 'rtl' : 'ltr'}
                  className={`inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/45 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-emerald-300 ${
                    useAdlam ? 'adlam-text' : ''
                  }`}
                >
                  <Bus className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.liveRatpBadge}</span>
                </span>
                {liveVehiclePresent && (
                  <span
                    dir={useAdlam ? 'rtl' : 'ltr'}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold ${statusDisplay.badgeClass} ${
                      useAdlam ? 'adlam-text' : ''
                    }`}
                  >
                    <span>{statusDisplay.label}</span>
                  </span>
                )}
              </>
            )}

            {dataSourceMode === 'simulation' && (
              <>
                <span
                  dir={useAdlam ? 'rtl' : 'ltr'}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-extrabold ${statusDisplay.badgeClass} ${
                    useAdlam ? 'adlam-text' : ''
                  }`}
                >
                  {liveBusStatus === 'red_light' ? (
                    <OctagonAlert className="h-3.5 w-3.5 shrink-0" />
                  ) : liveBusStatus === 'roadworks' ? (
                    <Construction className="h-3.5 w-3.5 shrink-0" />
                  ) : liveBusStatus === 'traffic_jam' ? (
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Bus className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{statusDisplay.label}</span>
                </span>

                <span className="rounded-lg border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200">
                  <span className={useAdlam ? 'adlam-text' : ''}>{t.simulationBadge}</span>
                </span>

                <span className="rounded-lg border border-white/10 bg-[#121925] px-2.5 py-1 text-xs font-bold text-slate-200">
                  <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                    {formatScriptDigits(liveBusSpeedKmh, useAdlam)}
                  </span>{' '}
                  <span className={useAdlam ? 'adlam-text' : ''}>{t.speedUnit}</span>
                </span>
              </>
            )}
          </div>
        )}

        <div
          dir={useAdlam ? 'rtl' : 'ltr'}
          className={`text-xs sm:text-sm font-bold tracking-wider text-slate-400 ${
            useAdlam ? 'adlam-text' : 'uppercase'
          }`}
        >
          {isNightClosure ? t.nightTitle : t.countdownBannerTitle}
        </div>

        {isNightClosure ? (
          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-3 text-red-400">
              <Moon className="h-8 w-8" />
              <span
                className={`text-5xl sm:text-7xl font-black tracking-tight text-white leading-none ${
                  useAdlam ? 'adlam-num' : 'tabular-clock'
                }`}
              >
                {formatClockTime(nextTerminusDeparture, useAdlam)}
              </span>
            </div>
            <p
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`mt-1 text-xs sm:text-sm text-red-200 ${useAdlam ? 'adlam-text' : ''}`}
            >
              {t.nightDescPrefix}{' '}
              <strong className={useAdlam ? 'adlam-num' : ''}>
                {formatScriptDigits(line.number, useAdlam)}
              </strong>{' '}
              {t.nightDescMiddle}{' '}
              <strong className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                {formatClockTime(nextTerminusDeparture, useAdlam)}
              </strong>
            </p>
          </div>
        ) : (
          <>
            <div className="mt-2.5 flex flex-col items-center justify-center">
              <div
                aria-live="polite"
                className={`text-6xl sm:text-7xl font-black tracking-tight leading-none ${
                  statusDisplay.isStopped && liveBusStatus !== 'stop_dwell'
                    ? 'text-amber-300'
                    : isImminent
                      ? 'text-emerald-400'
                      : 'text-white'
                } ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}
              >
                {formatCountdownClock(waitRemainingSeconds, useAdlam)}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-lg sm:text-2xl font-extrabold">
                <span className="inline-flex items-baseline gap-1.5 text-sky-300">
                  <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                    {formatScriptDigits(waitMinutesPart, useAdlam)}
                  </span>
                  <span className={`text-sm sm:text-base font-bold ${useAdlam ? 'adlam-text' : ''}`}>
                    {t.minuteUnit}
                  </span>
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="inline-flex items-baseline gap-1.5 text-emerald-300">
                  <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                    {formatScriptDigits(String(waitSecondsPart).padStart(2, '0'), useAdlam)}
                  </span>
                  <span className={`text-sm sm:text-base font-bold ${useAdlam ? 'adlam-text' : ''}`}>
                    {t.secondUnit}
                  </span>
                </span>
                {isImminent && !statusDisplay.isStopped && (
                  <span
                    dir={useAdlam ? 'rtl' : 'ltr'}
                    className={`ml-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-xs font-extrabold text-emerald-300 ${
                      useAdlam ? 'adlam-text' : ''
                    }`}
                  >
                    {t.countdownImminent}
                  </span>
                )}
              </div>
            </div>

            <div className="mx-auto mt-4 max-w-md space-y-2">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(6, Math.round(waitProgressRatio * 100))}%`,
                    backgroundColor:
                      liveBusStatus === 'red_light'
                        ? '#ef4444'
                        : liveBusStatus === 'roadworks' || liveBusStatus === 'traffic_jam'
                          ? '#f59e0b'
                          : line.accentColor,
                  }}
                />
              </div>

              {liveVehiclePresent ? (
                <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
                  <Bus className="h-3.5 w-3.5 shrink-0" style={{ color: line.accentColor }} />
                  <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
                    {liveBusCurrentStopName === liveBusNextStopName
                      ? `${t.approachingStopLabel} ${liveBusNextStopName}`
                      : t.betweenStopsLabel(liveBusCurrentStopName, liveBusNextStopName)}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
                    {t.theoreticalSubNotice}
                  </span>
                </div>
              )}

              {isSimulationMode && statusDisplay.isStopped && liveBusStatus !== 'stop_dwell' && (
                <div
                  dir={useAdlam ? 'rtl' : 'ltr'}
                  className={`text-[11px] font-semibold text-amber-300 ${useAdlam ? 'adlam-text' : ''}`}
                >
                  {t.stoppedNotice}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Explicit Opt-in Simulation Test Controls (Hidden by default) */}
      {!isNightClosure && (
        <div className="relative mb-4 rounded-2xl border border-white/10 bg-[#111824] p-3">
          {!isSimulationMode ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                dir={useAdlam ? 'rtl' : 'ltr'}
                className={`text-[11px] text-slate-400 ${useAdlam ? 'adlam-text' : ''}`}
              >
                {dataSourceMode === 'live_ratp' ? t.liveRatpBadge : t.theoreticalBadge}
              </span>
              <button
                type="button"
                onClick={onToggleSimulationMode}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#17202e] px-3 py-1 text-xs font-bold text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
              >
                <Play className="h-3 w-3 shrink-0 text-amber-400" />
                <span className={useAdlam ? 'adlam-text' : ''}>{t.enableSimTestButton}</span>
              </button>
            </div>
          ) : (
            <>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span
                  dir={useAdlam ? 'rtl' : 'ltr'}
                  className={`text-[11px] font-bold text-amber-300 ${
                    useAdlam ? 'adlam-text text-right' : ''
                  }`}
                >
                  {t.simulationBadge} · {t.conditionControlLabel}
                </span>
                <button
                  type="button"
                  onClick={onToggleSimulationMode}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 text-[11px] font-bold text-sky-200 hover:bg-sky-500/25 cursor-pointer"
                >
                  <span className={useAdlam ? 'adlam-text' : ''}>{t.disableSimTestButton}</span>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => onChangeCondition('auto')}
                  className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    manualCondition === 'auto'
                      ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-[#17202e] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <Play className="h-3.5 w-3.5 shrink-0" />
                  <span className={useAdlam ? 'adlam-text' : ''}>{t.btnFlowNormal}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onChangeCondition(manualCondition === 'red_light' ? 'auto' : 'red_light')
                  }
                  className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    manualCondition === 'red_light'
                      ? 'border-red-400/70 bg-red-500/25 text-red-200'
                      : 'border-white/10 bg-[#17202e] text-slate-300 hover:border-red-400/40'
                  }`}
                >
                  <OctagonAlert className="h-3.5 w-3.5 shrink-0 text-red-400" />
                  <span className={useAdlam ? 'adlam-text' : ''}>{t.btnRedLight}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onChangeCondition(manualCondition === 'traffic_jam' ? 'auto' : 'traffic_jam')
                  }
                  className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    manualCondition === 'traffic_jam'
                      ? 'border-amber-400/70 bg-amber-500/25 text-amber-200'
                      : 'border-white/10 bg-[#17202e] text-slate-300 hover:border-amber-400/40'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span className={useAdlam ? 'adlam-text' : ''}>{t.btnTrafficJam}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onChangeCondition(manualCondition === 'roadworks' ? 'auto' : 'roadworks')
                  }
                  className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    manualCondition === 'roadworks'
                      ? 'border-orange-400/70 bg-orange-500/25 text-orange-200'
                      : 'border-white/10 bg-[#17202e] text-slate-300 hover:border-orange-400/40'
                  }`}
                >
                  <TrafficCone className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                  <span className={useAdlam ? 'adlam-text' : ''}>{t.btnRoadworks}</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Bottom Summary Metrics */}
      <div className="relative grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-[#121925] px-3 py-2.5 text-center">
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-[11px] font-semibold text-slate-400 ${useAdlam ? 'adlam-text' : ''}`}
          >
            {t.passagePrefix}
          </div>
          <div
            className={`mt-1 text-base sm:text-lg font-extrabold text-white ${
              useAdlam ? 'adlam-num' : 'tabular-clock'
            }`}
          >
            {formatClockTime(passageAtDeparture, useAdlam)}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#121925] px-3 py-2.5 text-center">
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-[11px] font-semibold text-slate-400 ${useAdlam ? 'adlam-text' : ''}`}
          >
            {t.tripDurationLabel}
          </div>
          <div
            className={`mt-1 text-base sm:text-lg font-extrabold text-white ${
              useAdlam ? 'adlam-num' : 'tabular-clock'
            }`}
          >
            {formatScriptDigits(tripDurationMinutes, useAdlam)}{' '}
            <span className={`text-xs font-bold ${useAdlam ? 'adlam-text' : ''}`}>
              {t.minuteUnit}
            </span>
          </div>
          <div className="text-[10px] font-bold text-sky-400">
            <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
              {formatScriptDigits(stopsCount, useAdlam)}
            </span>{' '}
            <span className={useAdlam ? 'adlam-text' : ''}>
              {stopsCount > 1 ? t.stopPlural : t.stopSingular}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#121925] px-3 py-2.5 text-center">
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-[11px] font-semibold text-slate-400 ${useAdlam ? 'adlam-text' : ''}`}
          >
            {t.estimatedArrivalLabel}
          </div>
          <div
            className={`mt-1 text-base sm:text-lg font-extrabold ${
              delayMinutes > 0 ? 'text-amber-300' : 'text-emerald-300'
            } ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}
          >
            {formatClockTime(arrivalAtDestination, useAdlam)}
          </div>
          <div className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-slate-400">
            <Clock className="h-3 w-3 shrink-0" />
            <span className={useAdlam ? 'adlam-text' : ''}>
              {delayMinutes > 0
                ? `+${formatScriptDigits(delayMinutes, useAdlam)} ${t.minuteUnit}`
                : t.smoothTrafficSub}
            </span>
          </div>
        </div>
      </div>

      <div className="relative mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
        <Navigation className="h-3 w-3 shrink-0" style={{ color: line.accentColor }} />
        <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
          {t.fromOrigin(direction.origin)} ➔ {direction.headsign}
        </span>
      </div>
    </section>
  );
}
