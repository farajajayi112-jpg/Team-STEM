import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 sm:right-auto sm:bottom-5 sm:left-5 z-50 flex items-center gap-2.5 rounded-2xl bg-[#09142B] border border-cyan-400/30 px-4 py-2.5 text-xs font-medium text-white shadow-xl"
    >
      <WifiOff className="h-4 w-4 text-cyan-300 shrink-0" />
      <span>Offline mode active — guided procedure remains fully available.</span>
    </div>
  );
};
