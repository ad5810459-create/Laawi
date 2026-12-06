import { ArrowLeftRight, ArrowRight, Bus, Clock, Languages, Search } from 'lucide-react';
import {
  BusLine,
  computeScheduleSnapshot,
  formatClockTime,
  formatScriptDigits,
  getLineByNumber,
  LineSearchResult,
  StopCatalogEntry,
} from '../data/busLines';
import { getStrings } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';
import { StopSearchInput } from './StopSearchInput';

interface HomeViewProps {
  lines: BusLine[];
  now: Date;
  useAdlam: boolean;
  departureQuery: string;
  destinationQuery: string;
  stopCatalog: StopCatalogEntry[];
  searchResult: LineSearchResult;
  searchAttempted: boolean;
  onToggleScript: () => void;
  onChangeDepartureQuery: (value: string) => void;
  onChangeDestinationQuery: (value: string) => void;
  onSwapTripStops: () => void;
  onSubmitSearch: () => void;
  onOpenLine: (lineIndex: number) => void;
  onQuickTrip: (depName: string, destName: string) => void;
  onSelectTransferLeg: (lineIndex: number, depName: string, destName: string) => void;
}

const QUICK_TRIPS = [
  { dep: 'Mairie de Montreuil', dest: 'Bobigny - Pablo Picasso', lineNumber: '322' },
  { dep: 'Mairie de Montreuil', dest: 'Montreuil - Hôpital', lineNumber: '76' },
  { dep: 'Croix de Chavaux', dest: 'Gare de Val de Fontenay', lineNumber: '122' },
  { dep: 'Mairie de Montreuil', dest: 'Château de Vincennes', lineNumber: '124' },
  { dep: 'Croix de Chavaux', dest: 'Fontenay-sous-Bois RER', lineNumber: '127' },
  { dep: 'Mairie de Montreuil', dest: 'Romainville - Vassou', lineNumber: '129' },
] as const;

export function HomeView({
  lines,
  now,
  useAdlam,
  departureQuery,
  destinationQuery,
  stopCatalog,
  searchResult,
  searchAttempted,
  onToggleScript,
  onChangeDepartureQuery,
  onChangeDestinationQuery,
  onSwapTripStops,
  onSubmitSearch,
  onOpenLine,
  onQuickTrip,
  onSelectTransferLeg,
}: HomeViewProps) {
  const t = getStrings(useAdlam);
  const hasBothQueries =
    departureQuery.trim().length > 0 && destinationQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#070b10] text-slate-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10 space-y-8">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-slate-950 shadow-md shadow-sky-500/20">
              <Bus className="h-5 w-5 stroke-[2.5]" />
            </div>
            <div>
              <span
                dir={useAdlam ? 'rtl' : 'ltr'}
                className={`block text-base sm:text-lg font-extrabold text-white ${
                  useAdlam ? 'adlam-text' : ''
                }`}
              >
                {t.homeAppTitle}
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
                <Clock className="h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
                  {t.theoreticalBadge}
                </span>
                <span className="text-slate-500" aria-hidden="true">·</span>
                <span className={useAdlam ? 'adlam-num text-slate-200' : 'tabular-clock text-slate-200'}>
                  {formatClockTime(now, useAdlam)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PWAInstallButton useAdlam={useAdlam} />
            <button
              type="button"
              onClick={onToggleScript}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#17202e] px-4 py-2 text-xs font-bold text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-[#1e2a3c] cursor-pointer whitespace-nowrap shrink-0"
              aria-label={t.scriptToggleAria}
            >
              <Languages className="h-4 w-4 text-sky-400 shrink-0" />
              <span className={useAdlam ? 'adlam-num' : ''}>{t.scriptToggleLabel}</span>
            </button>
          </div>
        </header>

        {/* Hero Search Card */}
        <section
          aria-label={t.searchSectionTitle}
          className="relative rounded-3xl border border-white/10 bg-[#0d141e] p-5 sm:p-8"
        >
          <div className="relative max-w-2xl">
            <h1
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance ${
                useAdlam ? 'adlam-text text-right' : ''
              }`}
            >
              {t.homeHeroTitle}
            </h1>
            <p
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`mt-2 text-sm sm:text-base text-slate-300 leading-relaxed ${
                useAdlam ? 'adlam-text text-right' : ''
              }`}
            >
              {t.homeHeroSubtitle}
            </p>
          </div>

          <div className="relative mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr] md:items-end">
              <StopSearchInput
                id="home-departure-input"
                label={t.departureStopLabel}
                placeholder={t.departurePlaceholder}
                value={departureQuery}
                catalog={stopCatalog}
                useAdlam={useAdlam}
                dotVariant="departure"
                onChange={onChangeDepartureQuery}
                onSelectSuggestion={onChangeDepartureQuery}
                onSubmitSearch={onSubmitSearch}
              />

              <button
                type="button"
                onClick={onSwapTripStops}
                title={t.swapStopsAria}
                aria-label={t.swapStopsAria}
                className="flex h-11 w-full md:w-11 items-center justify-center rounded-xl border border-white/15 bg-[#17202e] text-sky-400 transition-colors hover:border-sky-400/50 hover:bg-[#1e2a3c] cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>

              <StopSearchInput
                id="home-destination-input"
                label={t.destinationStopLabel}
                placeholder={t.destinationPlaceholder}
                value={destinationQuery}
                catalog={stopCatalog}
                useAdlam={useAdlam}
                dotVariant="destination"
                onChange={onChangeDestinationQuery}
                onSelectSuggestion={onChangeDestinationQuery}
                onSubmitSearch={onSubmitSearch}
              />
            </div>

            {/* Search Feedback States */}
            {searchAttempted && !hasBothQueries && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200">
                <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
                  {t.emptyInputsHint}
                </span>
              </div>
            )}

            {hasBothQueries && searchResult.kind === 'transfer' && (
              <div className="space-y-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-100">
                <div
                  dir={useAdlam ? 'rtl' : 'ltr'}
                  className={useAdlam ? 'adlam-text font-semibold' : 'font-semibold'}
                >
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
                    className="min-h-[40px] rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 cursor-pointer hover:bg-amber-300"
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
                    className="min-h-[40px] rounded-xl border border-amber-400/50 bg-[#17202e] px-3.5 py-2 text-xs font-bold text-amber-200 cursor-pointer hover:bg-amber-400/20"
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

            {hasBothQueries && searchResult.kind === 'same_stop' && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200">
                <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
                  {t.sameStopWarning}
                </span>
              </div>
            )}

            {hasBothQueries && searchResult.kind === 'not_found' && (
              <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-200">
                <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
                  {t.stopNotFoundMessage}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={onSubmitSearch}
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`flex w-full min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-sky-400 px-6 py-3 text-sm sm:text-base font-extrabold text-slate-950 transition-all hover:bg-sky-300 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 cursor-pointer ${
                useAdlam ? 'adlam-text' : ''
              }`}
            >
              <Search className="h-4 w-4 stroke-[2.5] shrink-0" />
              <span>{t.searchNextBusButton}</span>
            </button>
          </div>
        </section>

        {/* Available Bus Lines + Quick Trips */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* All 6 Lines */}
          <section aria-label={t.availableLinesTitle} className="lg:col-span-7 space-y-3">
            <h2
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`text-xs font-bold tracking-wider text-slate-400 ${
                useAdlam ? 'adlam-text text-sm text-right' : 'uppercase'
              }`}
            >
              {t.availableLinesTitle}
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {lines.map((item, idx) => {
                const dir0 = item.directions[0];
                const snap = computeScheduleSnapshot(
                  now,
                  dir0,
                  0,
                  dir0.stops.length - 1,
                  0,
                  false,
                  undefined,
                  item.number,
                );
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => onOpenLine(idx)}
                    className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101620] p-4 text-left transition-all hover:border-white/25 hover:bg-[#141d2b] cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="flex h-11 min-w-[64px] items-center justify-center rounded-xl px-3 text-lg font-extrabold"
                        style={{ backgroundColor: item.accentColor, color: item.badgeTextColor }}
                      >
                        <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                          {formatScriptDigits(item.number, useAdlam)}
                        </span>
                      </div>
                      <span
                        dir={useAdlam ? 'rtl' : 'ltr'}
                        className={`text-xs font-bold ${
                          snap.isNightClosure ? 'text-amber-300' : 'text-sky-300'
                        } ${useAdlam ? 'adlam-text' : ''}`}
                      >
                        {snap.isNightClosure ? (
                          <>
                            <span className={useAdlam ? 'adlam-text' : ''}>{t.firstDepartureSub}</span>{' '}
                            <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                              {formatClockTime(snap.passageAtDeparture, useAdlam)}
                            </span>
                          </>
                        ) : (
                          <>
                            {t.inPrefix}{' '}
                            <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                              {formatScriptDigits(snap.waitBeforeArrival, useAdlam)}
                            </span>{' '}
                            {t.minuteUnit}
                          </>
                        )}
                      </span>
                    </div>

                    <div className="mt-3.5">
                      <div className="text-sm font-extrabold text-white group-hover:text-sky-300 transition-colors leading-snug">
                        {dir0.origin} ⇄ {dir0.headsign}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                        <span>{item.city} · {item.operator}</span>
                        <span aria-hidden="true">·</span>
                        <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                          {formatScriptDigits(dir0.stops.length, useAdlam)}
                        </span>
                        <span className={useAdlam ? 'adlam-text' : ''}>{t.stopsLabelShort}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-slate-300">
                        <span className={useAdlam ? 'adlam-text' : ''}>{t.firstBusLabel} :</span>
                        <span className={`text-white ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}>
                          {formatClockTime(snap.firstBusAtTerminus, useAdlam)}
                        </span>
                        <span className="text-slate-600" aria-hidden="true">·</span>
                        <span className={useAdlam ? 'adlam-text' : ''}>{t.lastBusLabel} :</span>
                        <span className={`text-white ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}>
                          {formatClockTime(snap.lastBusAtTerminus, useAdlam)}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Quick Trips */}
          <section aria-label={t.quickTripsTitle} className="lg:col-span-5 space-y-3">
            <h2
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`text-xs font-bold tracking-wider text-slate-400 ${
                useAdlam ? 'adlam-text text-sm text-right' : 'uppercase'
              }`}
            >
              {t.quickTripsTitle}
            </h2>

            <div className="divide-y divide-white/[0.06] rounded-2xl border border-white/10 bg-[#101620] px-2 py-1">
              {QUICK_TRIPS.map((trip) => {
                const lineInfo = getLineByNumber(lines, trip.lineNumber);
                return (
                  <button
                    key={`${trip.lineNumber}-${trip.dep}-${trip.dest}`}
                    type="button"
                    onClick={() => onQuickTrip(trip.dep, trip.dest)}
                    className="flex w-full min-h-[52px] items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.04] cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0 text-xs sm:text-sm font-semibold text-slate-200">
                      <span className="truncate">{trip.dep}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                      <span className="truncate text-white font-bold">{trip.dest}</span>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-extrabold ${
                        useAdlam ? 'adlam-num' : 'tabular-clock'
                      }`}
                      style={{
                        backgroundColor: lineInfo ? lineInfo.accentColor : '#38bdf8',
                        color: lineInfo ? lineInfo.badgeTextColor : '#04131c',
                      }}
                    >
                      {formatScriptDigits(trip.lineNumber, useAdlam)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
