import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';

export const OfflineBanner: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [justRestored, setJustRestored] = useState<boolean>(false);

  useEffect(() => {
    const handleOffline = () => {
      setIsOnline(false);
      setJustRestored(false);
    };
    const handleOnline = () => {
      setIsOnline(true);
      setJustRestored(true);
      setTimeout(() => setJustRestored(false), 4000);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (isOnline && !justRestored) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`px-4 py-2 text-xs font-semibold flex items-center justify-center gap-2 border-b transition-colors ${
        isOnline
          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
          : 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/30'
      }`}
    >
      {isOnline ? (
        <>
          <Wifi className="w-3.5 h-3.5 shrink-0" />
          <span>Back online — all local progress remains safely synced.</span>
        </>
      ) : (
        <>
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>Offline Mode Active — your assessments, roadmaps, and local progress continue working seamlessly.</span>
        </>
      )}
    </div>
  );
};
