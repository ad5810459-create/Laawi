import { useEffect, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import {
  BUS_LINES,
  formatScriptDigits,
  getLineByNumber,
  normalizeStopQuery,
  StopCatalogEntry,
} from '../data/busLines';

interface StopSearchInputProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  catalog: StopCatalogEntry[];
  useAdlam: boolean;
  dotVariant: 'departure' | 'destination';
  onChange: (value: string) => void;
  onSelectSuggestion: (stopName: string) => void;
  onSubmitSearch: () => void;
}

export function StopSearchInput({
  id,
  label,
  placeholder,
  value,
  catalog,
  useAdlam,
  dotVariant,
  onChange,
  onSelectSuggestion,
  onSubmitSearch,
}: StopSearchInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normQuery = normalizeStopQuery(value);
  const exactMatch = catalog.some((entry) => normalizeStopQuery(entry.name) === normQuery);

  const filtered =
    !normQuery || exactMatch
      ? catalog
      : catalog.filter((entry) => normalizeStopQuery(entry.name).includes(normQuery));

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={id}
        dir={useAdlam ? 'rtl' : 'ltr'}
        className={`flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-1.5 ${
          useAdlam ? 'adlam-text justify-end' : ''
        }`}
      >
        {dotVariant === 'departure' ? (
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
        ) : (
          <MapPin className="h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </label>

      <div className="relative flex items-center">
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          value={value}
          placeholder={placeholder}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              if (filtered.length > 0 && !exactMatch && normQuery) {
                onSelectSuggestion(filtered[0].name);
              }
              setIsOpen(false);
              onSubmitSearch();
            } else if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#17202e] pl-3 pr-9 py-2 text-sm font-semibold text-white placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400"
        />

        {value.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setIsOpen(true);
            }}
            aria-label="Effacer"
            className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && filtered.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-white/15 bg-[#121a26] p-1 shadow-2xl shadow-black/70"
        >
          {filtered.map((entry) => {
            const isSelected = normalizeStopQuery(entry.name) === normQuery;
            return (
              <li key={entry.name} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onSelectSuggestion(entry.name);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-400/15 text-sky-300 font-bold'
                      : 'text-slate-200 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="truncate">{entry.name}</span>
                  <span className="flex flex-wrap items-center justify-end gap-1 shrink-0">
                    {entry.lineNumbers.map((num) => {
                      const lineInfo = getLineByNumber(BUS_LINES, num);
                      return (
                        <span
                          key={num}
                          className={`rounded px-1.5 py-0.5 text-[11px] font-extrabold ${
                            useAdlam ? 'adlam-num' : 'tabular-clock'
                          }`}
                          style={{
                            backgroundColor: lineInfo ? lineInfo.accentColor : '#38bdf8',
                            color: lineInfo ? lineInfo.badgeTextColor : '#04131c',
                          }}
                        >
                          {formatScriptDigits(num, useAdlam)}
                        </span>
                      );
                    })}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
