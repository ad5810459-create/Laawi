import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Clock,
  Moon,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  BusDirection,
  BusLine,
  formatClockTime,
  formatScriptDigits,
  LineSearchResult,
  ScheduleSnapshot,
  StopCatalogEntry,
} from '../data/busLines';
import { getStrings } from '../i18n/translations';
import { StopSearchInput } from './StopSearchInput';

interface MetricsDashboardProps {
  lines: BusLine[];
  line: BusLine;
  direction: BusDirection;
  schedule: ScheduleSnapshot;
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
  onChangeDepartureQuery: (value: string) => void;
  onChangeDestinationQuery: (value: string) => void;
  onSelectDepartureSuggestion: (stopName: string) => void;
  onSelectDestinationSuggestion: (stopName: string) => void;
  onSwapTripStops: () => void;
  onSearchNextBus: () => void;
  onSelectTransferLeg: (lineIndex: number, depName: string, destName: string) => void;
  onCycleSimulation: () => void;
}

export function MetricsDashboard({
  lines,
  line,
  direction,
  schedule,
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
  onChangeDepartureQuery,
  onChangeDestinationQuery,
  onSelectDepartureSuggestion,
  onSelectDestinationSuggestion,
  onSwapTripStops,
  onSearchNextBus,
  onSelectTransferLeg,
  onCycleSimulation,
}: MetricsDashboardProps) {
  const t = getStrings(useAdlam);

  const {
    dataSourceMode,
    isNightClosure,
    headwayMinutes,
    firstBusAtDeparture,
    lastBusAtDeparture,
    nextTerminusDeparture,
    passageAtDeparture,
    waitBeforeArrival,
    tripDurationMinutes,
    stopsCount,
    arrivalAtDestination,
    upcomingBuses,
  } = schedule;

  const statusTone = isNightClosure
    ? 'border-red-500/35 bg-red-500/10 text-red-200'
    : delayMinutes > 0
      ? 'border-amber-500/40 bg-amber-500/10 text-amber-100'
      : dataSourceMode === 'live_ratp'
        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
        : 'border-sky-400/30 bg-sky-500/10 text-sky-100';

  const simButtonLabel = forceNightMode
    ? t.resetSimButton
    : delayMinutes === 0
      ? t.testDelayButton
      : delayMinutes === 4
        ? t.testHeavyDelayButton
        : t.testNightButton;

  return (
    <div className="space-y-4">
      {/* Status Banner */}
      <div
        role="status"
        aria-live="polite"
        className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm leading-relaxed ${statusTone}`}
      >
        <div className="mt-0.5 shrink-0">
          {isNightClosure ? (
            <Moon className="h-5 w-5 text-red-400" />
          ) : delayMinutes > 0 ? (
            <AlertTriangle className="h-5 w-5 text-amber-400" />
          ) : dataSourceMode === 'live_ratp' ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          ) : (
            <Clock className="h-5 w-5 text-sky-400" />
          )}
        </div>
        <div
          className={`min-w-0 flex-1 ${useAdlam ? 'adlam-text text-right' : 'text-left'}`}
          dir={useAdlam ? 'rtl' : 'ltr'}
        >
          <p className="font-bold text-white">
            {isNightClosure ? (
              t.noBusAtThisHour
            ) : delayMinutes > 0 ? (
              <>
                {t.delayTitlePrefix}{' '}
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  +{formatScriptDigits(delayMinutes, useAdlam)}
                </span>{' '}
                {t.minuteUnit}
              </>
            ) : dataSourceMode === 'live_ratp' ? (
              t.normalTitle
            ) : (
              t.theoreticalTitle
            )}
          </p>
          <p className="mt-1 text-xs sm:text-sm opacity-90">
            {isNightClosure ? (
              <>
                {t.nightDescPrefix}{' '}
                <strong className={useAdlam ? 'adlam-num' : ''}>
                  {formatScriptDigits(line.number, useAdlam)}
                </strong>{' '}
                {t.nightDescMiddle}{' '}
                <strong className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatClockTime(nextTerminusDeparture, useAdlam)}
                </strong>
                {useAdlam ? '' : '.'}
              </>
            ) : delayMinutes > 0 ? (
              useAdlam ? (
                t.delayDescSuffix
              ) : (
                `${delayReason}. ${t.delayDescSuffix}`
              )
            ) : (
              <>
                {t.normalDescOriginPrefix}{' '}
                <span dir="ltr" className="inline-block font-semibold">
                  {direction.origin}
                </span>{' '}
                {t.normalDescAt}{' '}
                <strong className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatClockTime(nextTerminusDeparture, useAdlam)}
                </strong>{' '}
                ({t.normalDescEvery}{' '}
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatScriptDigits(headwayMinutes, useAdlam)}
                </span>{' '}
                {t.minuteUnit}).
              </>
            )}
          </p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-slate-200/90">
            <span className={useAdlam ? 'adlam-text' : ''}>{t.firstBusLabel} :</span>
            <strong className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
              {formatClockTime(firstBusAtDeparture, useAdlam)}
            </strong>
            <span className="opacity-50" aria-hidden="true">·</span>
            <span className={useAdlam ? 'adlam-text' : ''}>{t.lastBusLabel} :</span>
            <strong className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
              {formatClockTime(lastBusAtDeparture, useAdlam)}
            </strong>
          </p>
        </div>
      </div>

      {/* Trip Search Card: Free-text Departure + Arrival across all lines */}
      <section
        aria-label={t.searchSectionTitle}
        className="rounded-2xl border border-white/10 bg-[#101620] p-4 space-y-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`flex items-center gap-2 text-xs font-bold tracking-wider text-slate-300 ${
              useAdlam ? 'adlam-text text-sm' : 'uppercase'
            }`}
          >
            <Search className="h-3.5 w-3.5 text-sky-400 shrink-0" />
            <span>{t.searchSectionTitle}</span>
          </h2>
          <button
            type="button"
            onClick={onSwapTripStops}
            title={t.swapStopsAria}
            aria-label={t.swapStopsAria}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#17202e] px-2.5 py-1 text-xs font-bold text-sky-300 transition-colors hover:border-sky-400/40 hover:bg-[#1e2a3c] cursor-pointer shrink-0"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
            <span className={useAdlam ? 'adlam-text' : ''}>{t.swapStopsButton}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <StopSearchInput
            id="departure-stop-input"
            label={t.departureStopLabel}
            placeholder={t.departurePlaceholder}
            value={departureQuery}
            catalog={stopCatalog}
            useAdlam={useAdlam}
            dotVariant="departure"
            onChange={onChangeDepartureQuery}
            onSelectSuggestion={onSelectDepartureSuggestion}
            onSubmitSearch={onSearchNextBus}
          />

          <StopSearchInput
            id="destination-stop-input"
            label={t.destinationStopLabel}
            placeholder={t.destinationPlaceholder}
            value={destinationQuery}
            catalog={stopCatalog}
            useAdlam={useAdlam}
            dotVariant="destination"
            onChange={onChangeDestinationQuery}
            onSelectSuggestion={onSelectDestinationSuggestion}
            onSubmitSearch={onSearchNextBus}
          />
        </div>

        {/* Auto-matched Line / Transfer / Warning Feedback */}
        {searchResult.kind === 'direct' && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#0c1118] px-3 py-2 text-xs text-slate-300">
            <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
              {t.autoLineLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-white truncate">
              <span
                className="rounded-md px-2 py-0.5 font-extrabold"
                style={{ backgroundColor: line.accentColor, color: line.badgeTextColor }}
              >
                <span className={useAdlam ? 'adlam-text' : ''}>{t.busWord}</span>{' '}
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatScriptDigits(line.number, useAdlam)}
                </span>
              </span>
              <span className="truncate text-sky-300">➔ {direction.headsign}</span>
            </span>
          </div>
        )}

        {searchResult.kind === 'transfer' && (
          <div className="space-y-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-100">
            <div dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text font-semibold' : 'font-semibold'}>
              {t.transferNeededPrefix}{' '}
              <strong dir="ltr" className="text-white inline-block">
                {searchResult.transferStopName}
              </strong>{' '}
              :
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onSelectTransferLeg(
                    searchResult.firstLineIndex,
                    searchResult.departureName,
                    searchResult.transferStopName,
                  )
                }
                className="rounded-lg bg-amber-400 px-2.5 py-1.5 text-xs font-extrabold text-slate-950 cursor-pointer hover:bg-amber-300"
              >
                <span className={useAdlam ? 'adlam-text' : ''}>{t.busWord}</span>{' '}
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatScriptDigits(lines[searchResult.firstLineIndex].number, useAdlam)}
                </span>{' '}
                ➔ {searchResult.transferStopName}
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectTransferLeg(
                    searchResult.secondLineIndex,
                    searchResult.transferStopName,
                    searchResult.destinationName,
                  )
                }
                className="rounded-lg border border-amber-400/50 bg-[#17202e] px-2.5 py-1.5 text-xs font-bold text-amber-200 cursor-pointer hover:bg-amber-400/20"
              >
                <span className={useAdlam ? 'adlam-text' : ''}>{t.busWord}</span>{' '}
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatScriptDigits(lines[searchResult.secondLineIndex].number, useAdlam)}
                </span>{' '}
                ➔ {searchResult.destinationName}
              </button>
            </div>
          </div>
        )}

        {searchResult.kind === 'same_stop' && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-200">
            <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
              {t.sameStopWarning}
            </span>
          </div>
        )}

        {searchResult.kind === 'not_found' &&
          departureQuery.trim().length > 0 &&
          destinationQuery.trim().length > 0 && (
            <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-2.5 text-xs text-red-200">
              <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
                {t.stopNotFoundMessage}
              </span>
            </div>
          )}

        <button
          type="button"
          onClick={onSearchNextBus}
          dir={useAdlam ? 'rtl' : 'ltr'}
          className={`flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition-all hover:bg-sky-300 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 cursor-pointer ${
            useAdlam ? 'adlam-text' : ''
          }`}
        >
          <Search className="h-4 w-4 stroke-[2.5] shrink-0" />
          <span>{t.searchNextBusButton}</span>
        </button>
      </section>

      {/* 3 Real-Time Metric Cards for Selected Trip */}
      <section aria-label="Indicateurs temps réel du trajet" className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="rounded-2xl border border-white/10 bg-[#101620] p-3.5 text-center">
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-[11px] sm:text-xs font-semibold text-slate-400 ${
              useAdlam ? 'adlam-text' : ''
            }`}
          >
            {t.beforeDepartureLabel}
          </div>
          <div
            className={`mt-1.5 text-xl sm:text-2xl font-extrabold text-white leading-tight ${
              useAdlam ? 'adlam-num' : 'tabular-clock'
            }`}
          >
            {isNightClosure ? (
              formatClockTime(nextTerminusDeparture, useAdlam)
            ) : (
              <>
                {formatScriptDigits(waitBeforeArrival, useAdlam)}{' '}
                <span className={`text-base font-bold ${useAdlam ? 'adlam-text' : ''}`}>
                  {t.minuteUnit}
                </span>
              </>
            )}
          </div>
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`mt-1.5 text-[11px] font-bold text-sky-400 ${
              useAdlam ? 'adlam-text' : 'tabular-clock'
            }`}
          >
            {isNightClosure ? (
              t.firstDepartureSub
            ) : (
              <>
                {t.passagePrefix}{' '}
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatClockTime(passageAtDeparture, useAdlam)}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101620] p-3.5 text-center">
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-[11px] sm:text-xs font-semibold text-slate-400 ${
              useAdlam ? 'adlam-text' : ''
            }`}
          >
            {t.tripDurationLabel}
          </div>
          <div
            className={`mt-1.5 text-xl sm:text-2xl font-extrabold text-white leading-tight ${
              useAdlam ? 'adlam-num' : 'tabular-clock'
            }`}
          >
            {formatScriptDigits(tripDurationMinutes, useAdlam)}{' '}
            <span className={`text-base font-bold ${useAdlam ? 'adlam-text' : ''}`}>
              {t.minuteUnit}
            </span>
          </div>
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`mt-1.5 text-[11px] font-bold text-sky-400 ${
              useAdlam ? 'adlam-text' : 'tabular-clock'
            }`}
          >
            <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
              {formatScriptDigits(stopsCount, useAdlam)}
            </span>{' '}
            {stopsCount > 1 ? t.stopPlural : t.stopSingular}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101620] p-3.5 text-center">
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-[11px] sm:text-xs font-semibold text-slate-400 ${
              useAdlam ? 'adlam-text' : ''
            }`}
          >
            {t.estimatedArrivalLabel}
          </div>
          <div
            className={`mt-1.5 text-xl sm:text-2xl font-extrabold text-white leading-tight ${
              useAdlam ? 'adlam-num' : 'tabular-clock'
            }`}
          >
            {formatClockTime(arrivalAtDestination, useAdlam)}
          </div>
          <div
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`mt-1.5 text-[11px] font-bold ${
              delayMinutes > 0 ? 'text-amber-400' : 'text-emerald-400'
            } ${useAdlam ? 'adlam-text' : 'tabular-clock'}`}
          >
            {delayMinutes > 0 ? (
              <>
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  +{formatScriptDigits(delayMinutes, useAdlam)}
                </span>{' '}
                {t.minuteUnit} {t.delaySubSuffix}
              </>
            ) : (
              t.smoothTrafficSub
            )}
          </div>
        </div>
      </section>

      {/* Upcoming Buses for Departure -> Destination */}
      <section
        aria-label={t.upcomingBusesTitle}
        className={`rounded-2xl border bg-[#101620] p-4 transition-colors duration-300 ${
          searchHighlight ? 'border-sky-400/70 ring-2 ring-sky-400/20' : 'border-white/10'
        }`}
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
          <span
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-xs font-bold tracking-wider text-slate-300 ${
              useAdlam ? 'adlam-text text-sm' : 'uppercase'
            }`}
          >
            {t.upcomingBusesTitle}
          </span>
          <span className="text-xs text-slate-400 truncate max-w-[230px]">
            {resolvedDepartureName} ➔ {resolvedDestinationName}
          </span>
        </div>

        <div className="mt-2.5 divide-y divide-white/[0.06]">
          {upcomingBuses.map((bus, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-2.5 first:pt-1 last:pb-1 text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  dir={useAdlam ? 'rtl' : 'ltr'}
                  className={`text-xs font-bold ${
                    idx === 0 ? 'text-emerald-400' : 'text-slate-400'
                  } ${useAdlam ? 'adlam-text' : ''}`}
                >
                  {idx === 0 ? t.busRankFirst : idx === 1 ? t.busRankSecond : t.busRankThird}
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-bold text-white">
                  <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                    {formatClockTime(bus.departureTime, useAdlam)}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span className={`text-sky-300 ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}>
                    {formatClockTime(bus.arrivalTime, useAdlam)}
                  </span>
                </span>
              </div>

              <span
                dir={useAdlam ? 'rtl' : 'ltr'}
                className={`font-extrabold ${
                  idx === 0 ? 'text-emerald-400' : 'text-slate-300'
                } ${useAdlam ? 'adlam-text' : 'tabular-clock'}`}
              >
                {isNightClosure ? (
                  <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                    {formatClockTime(bus.departureTime, useAdlam)}
                  </span>
                ) : (
                  <>
                    {t.inPrefix}{' '}
                    <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                      {formatScriptDigits(bus.waitMinutes, useAdlam)}
                    </span>{' '}
                    {t.minuteUnit}
                  </>
                )}
              </span>
            </div>
          ))}
        </div>

        {/* Traffic Simulation Controls */}
        <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
            <span className="adlam-text">
              𞤀𞤁𞤂𞤢𞤃 ·{' '}
              <span className={useAdlam ? 'adlam-text' : ''}>{t.busWord}</span>{' '}
              <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                {formatScriptDigits(line.number, useAdlam)}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={onCycleSimulation}
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-amber-400/35 bg-[#17202e] px-3.5 py-2 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-400/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0 cursor-pointer ${
              useAdlam ? 'adlam-text' : ''
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            <span>{simButtonLabel}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
