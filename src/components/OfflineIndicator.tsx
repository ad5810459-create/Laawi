import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { getStrings } from '../i18n/translations';

interface OfflineIndicatorProps {
  useAdlam: boolean;
}

export function OfflineIndicator({ useAdlam }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();
  const t = getStrings(useAdlam);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/95 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-xl"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span dir={useAdlam ? 'rtl' : 'ltr'} className={useAdlam ? 'adlam-text' : ''}>
        {t.offlineBadgeText}
      </span>
    </div>
  );
}
