'use client';

import { MessageCircle, X } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

interface AIChatTriggerProps {
  isOpen: boolean;
  onClick: () => void;
}

export function AIChatTrigger({ isOpen, onClick }: AIChatTriggerProps) {
  return (
    <button
      onClick={onClick}
      aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
      className={cn(
        'fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40',
        isOpen
          ? 'bg-slate-900 text-white rotate-0'
          : 'bg-blue-600 text-white',
      )}
    >
      {isOpen ? (
        <X className="h-5 w-5" />
      ) : (
        <div className="relative">
          <MessageCircle className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-300 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-200" />
          </span>
        </div>
      )}
    </button>
  );
}
