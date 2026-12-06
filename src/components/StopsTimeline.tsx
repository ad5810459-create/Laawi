import { useState } from 'react';
import { Bus } from 'lucide-react';
import {
  addMinutes,
  BusDirection,
  formatClockTime,
  formatScriptDigits,
  ScheduleSnapshot,
} from '../data/busLines';
import { getStrings } from '../i18n/translations';

interface StopsTimelineProps {
  direction: BusDirection;
  schedule: ScheduleSnapshot;
  departureStopIdx: number;
  destinationStopIdx: number;
  delayMinutes: number;
  accentColor: string;
  useAdlam: boolean;
  onSelectDepartureStop: (stopName: string) => void;
  onSelectDestinationStop: (stopName: string) => void;
}

export function StopsTimeline({
  direction,
  schedule,
  departureStopIdx,
  destinationStopIdx,
  delayMinutes,
  accentColor,
  useAdlam,
  onSelectDepartureStop,
  onSelectDestinationStop,
}: StopsTimelineProps) {
  const [pickMode, setPickMode] = useState<'departure' | 'destination'>('departure');
  const { isNightClosure, nextTerminusDeparture, activeBusStopIdx } = schedule;
  const stops = direction.stops;
  const t = getStrings(useAdlam);

  const handleStopClick = (stopName: string) => {
    if (pickMode === 'departure') {
      onSelectDepartureStop(stopName);
    } else {
      onSelectDestinationStop(stopName);
    }
  };

  return (
    <section
      aria-label={t.allStopsHeader}
      className="flex flex-col rounded-2xl border border-white/10 bg-[#101620] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0c1118] px-4 sm:px-5 py-3">
        <div
          dir={useAdlam ? 'rtl' : 'ltr'}
          className={`text-xs font-bold tracking-wider text-slate-400 ${
            useAdlam ? 'adlam-text text-sm' : 'uppercase'
          }`}
        >
          {t.allStopsHeader}
        </div>

        <div className="flex items-center gap-2">
          <span
            dir={useAdlam ? 'rtl' : 'ltr'}
            className={`text-[11px] font-medium text-slate-400 hidden sm:inline ${
              useAdlam ? 'adlam-text' : ''
            }`}
          >
            {t.clickStopLabel}
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-[#17202e] p-1">
            <button
              type="button"
              onClick={() => setPickMode('departure')}
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                useAdlam ? 'adlam-text' : ''
              } ${
                pickMode === 'departure'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.pickModeDeparture}
            </button>
            <button
              type="button"
              onClick={() => setPickMode('destination')}
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                useAdlam ? 'adlam-text' : ''
              } ${
                pickMode === 'destination'
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.pickModeDestination}
            </button>
          </div>
        </div>
      </div>

      <div className="divide-y divide-white/[0.04] px-3 sm:px-5 py-2">
        {stops.map((stop, idx) => {
          const stopArrival = addMinutes(
            nextTerminusDeparture,
            stop.offsetMin + delayMinutes,
          );
          const isFirst = idx === 0;
          const isLast = idx === stops.length - 1;
          const isBeforeDeparture = idx < departureStopIdx;
          const isAfterDestination = idx > destinationStopIdx;
          const isDeparture = idx === departureStopIdx;
          const isDestination = idx === destinationStopIdx;
          const isInTrip = idx >= departureStopIdx && idx <= destinationStopIdx;
          const hasLiveBus = !isNightClosure && schedule.liveVehiclePresent && idx === activeBusStopIdx;

          const topLineActive = idx > departureStopIdx && idx <= destinationStopIdx;
          const bottomLineActive = idx >= departureStopIdx && idx < destinationStopIdx;

          return (
            <button
              key={`${stop.name}-${idx}`}
              type="button"
              onClick={() => handleStopClick(stop.name)}
              aria-current={isDeparture ? 'location' : undefined}
              className={`group flex w-full min-h-[64px] items-stretch text-left transition-colors rounded-xl px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 cursor-pointer ${
                isDeparture
                  ? 'bg-emerald-500/[0.08]'
                  : isDestination
                    ? 'bg-sky-400/[0.09]'
                    : isInTrip
                      ? 'bg-white/[0.02] hover:bg-white/[0.04]'
                      : 'hover:bg-white/[0.03]'
              }`}
            >
              {/* Route Track Column */}
              <div className="relative flex w-9 shrink-0 flex-col items-center">
                <div
                  className={`w-[4px] flex-1 ${
                    isFirst ? 'bg-transparent' : topLineActive ? '' : 'bg-slate-700'
                  }`}
                  style={!isFirst && topLineActive ? { backgroundColor: accentColor } : undefined}
                />
                <div
                  className={`relative z-10 rounded-full transition-transform ${
                    isDeparture
                      ? 'h-4 w-4 bg-emerald-400 ring-4 ring-emerald-400/25'
                      : isDestination
                        ? 'h-4 w-4 ring-4 ring-white/20'
                        : isInTrip
                          ? 'h-3.5 w-3.5 bg-[#090d12] border-[3px] group-hover:scale-110'
                          : 'h-3.5 w-3.5 bg-[#090d12] border-[3px] border-slate-600 group-hover:border-slate-400'
                  }`}
                  style={
                    isDestination
                      ? { backgroundColor: accentColor }
                      : isInTrip && !isDeparture
                        ? { borderColor: accentColor }
                        : undefined
                  }
                />
                {hasLiveBus && (
                  <div
                    title={t.liveBusTitle}
                    className="absolute top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/40 ring-2 ring-[#101620]"
                  >
                    <Bus className="h-3.5 w-3.5 stroke-[2.5]" />
                  </div>
                )}
                <div
                  className={`w-[4px] flex-1 ${
                    isLast ? 'bg-transparent' : bottomLineActive ? '' : 'bg-slate-700'
                  }`}
                  style={!isLast && bottomLineActive ? { backgroundColor: accentColor } : undefined}
                />
              </div>

              {/* Stop Info & Connections */}
              <div className="flex flex-1 items-start justify-between gap-3 py-3 pl-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-sm sm:text-base font-bold leading-snug ${
                        isDeparture
                          ? 'text-emerald-300'
                          : isDestination
                            ? 'text-sky-300'
                            : isBeforeDeparture || isAfterDestination
                              ? 'text-slate-500'
                              : 'text-slate-100'
                      }`}
                    >
                      {stop.name}
                    </span>
                    {isDeparture && (
                      <span
                        dir={useAdlam ? 'rtl' : 'ltr'}
                        className={`text-[11px] font-bold text-emerald-400 ${
                          useAdlam ? 'adlam-text' : ''
                        }`}
                      >
                        · {t.tagDeparture}
                      </span>
                    )}
                    {isDestination && (
                      <span
                        dir={useAdlam ? 'rtl' : 'ltr'}
                        className={`text-[11px] font-bold text-sky-400 ${
                          useAdlam ? 'adlam-text' : ''
                        }`}
                      >
                        · {t.tagDestination}
                      </span>
                    )}
                  </div>

                  {stop.connections.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      {stop.connections.map((conn) => (
                        <span
                          key={conn}
                          className={`inline-flex items-center rounded-md border border-white/10 bg-[#17202e] px-2 py-0.5 text-[11px] font-bold ${
                            isBeforeDeparture || isAfterDestination
                              ? 'text-slate-500'
                              : 'text-slate-300'
                          } ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}
                        >
                          {formatScriptDigits(conn, useAdlam)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Passage Clock & Offset */}
                <div className="shrink-0 text-right">
                  <div
                    className={`text-sm sm:text-base font-extrabold ${
                      isBeforeDeparture || isAfterDestination ? 'text-slate-500' : 'text-white'
                    } ${useAdlam ? 'adlam-num' : 'tabular-clock'}`}
                  >
                    {formatClockTime(stopArrival, useAdlam)}
                  </div>
                  <div
                    className={`mt-0.5 text-xs font-medium text-slate-400 ${
                      useAdlam ? 'adlam-num' : 'tabular-clock'
                    }`}
                  >
                    +{formatScriptDigits(stop.offsetMin + delayMinutes, useAdlam)} {t.minuteUnit}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
