import { useState } from 'react';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { getStrings } from '../i18n/translations';

interface PWAInstallButtonProps {
  useAdlam: boolean;
}

export function PWAInstallButton({ useAdlam }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const t = getStrings(useAdlam);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-sky-400/50 bg-sky-400/15 px-3.5 py-1.5 text-xs font-extrabold text-sky-300 transition-colors hover:bg-sky-400/25 cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
          {t.installAppButton}
        </span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-400/10 px-3 py-1.5 text-xs font-bold text-sky-300 transition-colors hover:border-sky-400/65 hover:bg-sky-400/20 cursor-pointer whitespace-nowrap shrink-0"
      >
        <Smartphone className="h-4 w-4 shrink-0" />
        <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
          {t.addToHomeScreenButton}
        </span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#0f1722] p-6 shadow-2xl text-slate-100">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/pwa-192x192.png"
                  alt=""
                  className="h-11 w-11 rounded-xl border border-white/15 shrink-0"
                />
                <h3
                  id="pwa-install-title"
                  dir={useAdlam ? 'rtl' : 'ltr'}
                  className={`text-base font-extrabold text-white ${useAdlam ? 'adlam-text' : ''}`}
                >
                  {t.iosInstallTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t.closeButton}
                className="rounded-lg border border-white/10 bg-[#17202e] p-1.5 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`mt-4 space-y-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed ${
                useAdlam ? 'adlam-text text-right' : ''
              }`}
            >
              <div className="rounded-xl border border-white/10 bg-[#141d2b] px-3.5 py-2.5">
                {t.iosInstallStep1}
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#141d2b] px-3.5 py-2.5">
                <Share className="h-4 w-4 text-sky-400 shrink-0" />
                <span>{t.iosInstallStep2}</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#141d2b] px-3.5 py-2.5">
                <PlusSquare className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{t.iosInstallStep3}</span>
              </div>

              {!isIOS && (
                <p className="text-[11px] text-slate-400 pt-1">{t.iosInstallSafariTip}</p>
              )}
              {isIOS && (
                <p className="text-[11px] text-amber-300/90 pt-1">{t.iosInstallSafariTip}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              dir={useAdlam ? 'rtl' : 'ltr'}
              className={`mt-5 w-full min-h-[42px] rounded-xl bg-sky-400 py-2 text-sm font-extrabold text-slate-950 hover:bg-sky-300 cursor-pointer ${
                useAdlam ? 'adlam-text' : ''
              }`}
            >
              {t.closeButton}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
