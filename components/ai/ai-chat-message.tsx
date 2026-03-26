'use client';

import Link from 'next/link';
import { ArrowUpRight, Bot, Star, User } from 'lucide-react';

import { cn } from '@/lib/utils/cn';
import type { ChatMessage } from '@/lib/hooks/use-ai-chat';
import { StreamingText } from './streaming-text';

interface AIChatMessageProps {
  message: ChatMessage;
  isStreaming?: boolean;
}

export function AIChatMessageBubble({ message, isStreaming = false }: AIChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={cn('flex gap-3', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
          <Bot className="h-4 w-4 text-blue-700" />
        </div>
      )}

      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3',
          isUser
            ? 'bg-slate-900 text-white'
            : 'bg-slate-50 text-slate-900',
        )}
      >
        {isUser ? (
          <p className="text-sm leading-relaxed">{message.content}</p>
        ) : (
          <StreamingText
            text={message.content}
            isStreaming={isStreaming}
            className="text-sm"
          />
        )}

        {message.products && message.products.length > 0 && (
          <div className="mt-3 space-y-2 border-t border-slate-200/60 pt-3">
            {message.products.slice(0, 3).map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-slate-900">{p.name}</p>
                  <p className="text-[11px] text-slate-500">{p.provider_name}</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    {p.primary_rate && (
                      <span className="text-sm font-bold text-slate-900">{p.primary_rate}%</span>
                    )}
                    {p.primary_fee && (
                      <span className="text-xs text-slate-500">${p.primary_fee} fee</span>
                    )}
                  </div>
                </div>
                {p.is_featured && (
                  <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200">
          <User className="h-4 w-4 text-slate-600" />
        </div>
      )}
    </div>
  );
}
