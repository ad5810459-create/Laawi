import { ArrowLeft, ArrowLeftRight, Languages } from 'lucide-react';
import { BusDirection, BusLine, formatClockTime, formatScriptDigits } from '../data/busLines';
import { getStrings } from '../i18n/translations';

interface RouteHeaderProps {
  lines: BusLine[];
  activeLineIndex: number;
  line: BusLine;
  direction: BusDirection;
  now: Date;
  useAdlam: boolean;
  onBackHome: () => void;
  onSelectLine: (index: number) => void;
  onToggleScript: () => void;
  onSwapDirection: () => void;
}

export function RouteHeader({
  lines,
  activeLineIndex,
  line,
  direction,
  now,
  useAdlam,
  onBackHome,
  onSelectLine,
  onToggleScript,
  onSwapDirection,
}: RouteHeaderProps) {
  const t = getStrings(useAdlam);

  return (
    <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d141e] p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-12 h-48 w-48 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: line.accentColor }}
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#17202e] px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-sky-400 shrink-0" />
            <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
              {t.backToHome}
            </span>
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-emerald-400">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-65" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className={`tabular-clock text-sm font-bold text-slate-100 ${useAdlam ? 'adlam-num' : ''}`}>
              {formatClockTime(now, useAdlam)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleScript}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-[#17202e] px-3.5 py-1.5 text-xs font-bold text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-[#1e2a3c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={t.scriptToggleAria}
        >
          <Languages className="h-4 w-4 text-sky-400 shrink-0" />
          <span className={useAdlam ? 'adlam-num' : ''}>
            {t.scriptToggleLabel}
          </span>
        </button>
      </div>

      {/* Line Switcher: 322, 76, 122, 124, 127, 129 */}
      <div className="relative mt-4 space-y-2">
        <span
          dir={useAdlam ? 'rtl' : 'ltr'}
          className={`block text-xs font-bold text-slate-400 ${
            useAdlam ? 'adlam-text text-right' : ''
          }`}
        >
          {t.lineSelectorLabel}
        </span>
        <div
          role="tablist"
          aria-label="Sélection de la ligne de bus"
          className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6 gap-1.5 rounded-xl bg-[#17202e] p-1"
        >
          {lines.map((item, idx) => {
            const isActive = idx === activeLineIndex;
            return (
              <button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectLine(idx)}
                className={`flex min-h-[40px] items-center justify-center rounded-lg px-2 py-1.5 text-sm font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'shadow-sm'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
                style={
                  isActive
                    ? { backgroundColor: item.accentColor, color: item.badgeTextColor }
                    : undefined
                }
              >
                <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
                  {formatScriptDigits(item.number, useAdlam)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div
            className="flex h-16 min-w-[88px] shrink-0 items-center justify-center rounded-2xl px-4 text-3xl font-extrabold shadow-lg"
            style={{ backgroundColor: line.accentColor, color: line.badgeTextColor }}
            aria-label={`Ligne ${line.number}`}
          >
            <span className={useAdlam ? 'adlam-num' : 'tabular-clock'}>
              {formatScriptDigits(line.number, useAdlam)}
            </span>
          </div>

          <div className="min-w-0">
            <div
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              style={{ color: line.accentColor }}
            >
              <span>{line.city}</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span>{line.operator}</span>
            </div>
            <h1 className="mt-1 text-lg sm:text-xl font-extrabold leading-snug text-white text-balance">
              <span className="mr-1.5" style={{ color: line.accentColor }} aria-hidden="true">
                ➔
              </span>
              {direction.headsign}
            </h1>
            <p
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`mt-0.5 text-xs text-slate-400 truncate ${useAdlam ? 'adlam-text text-left' : ''}`}
            >
              {t.fromOrigin(direction.origin)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSwapDirection}
          title={t.swapDirectionTitle}
          aria-label={t.swapDirectionAria}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#17202e] transition-all hover:border-sky-400/50 hover:bg-[#1e2a3c] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 cursor-pointer"
          style={{ color: line.accentColor }}
        >
          <ArrowLeftRight className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
