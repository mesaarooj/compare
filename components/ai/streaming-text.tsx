'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils/cn';

interface StreamingTextProps {
  text: string;
  isStreaming: boolean;
  className?: string;
}

export function StreamingText({ text, isStreaming, className }: StreamingTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isStreaming && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [text, isStreaming]);

  if (!text && !isStreaming) return null;

  const paragraphs = text.split('\n').filter(Boolean);

  return (
    <div ref={containerRef} className={cn('prose prose-sm prose-slate max-w-none', className)}>
      {paragraphs.map((p, i) => {
        if (p.startsWith('- ') || p.startsWith('* ')) {
          return (
            <li key={i} className="ml-4 list-disc text-slate-700">
              {renderInlineMarkdown(p.slice(2))}
            </li>
          );
        }
        return (
          <p key={i} className="mb-2 leading-relaxed text-slate-700">
            {renderInlineMarkdown(p)}
          </p>
        );
      })}
      {isStreaming && (
        <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-blue-500" />
      )}
    </div>
  );
}

function renderInlineMarkdown(text: string) {
  const parts: Array<string | JSX.Element> = [];
  const regex = /\*\*(.+?)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    parts.push(
      <strong key={match.index} className="font-semibold text-slate-900">
        {match[1]}
      </strong>,
    );
    last = regex.lastIndex;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }

  return parts.length > 0 ? parts : text;
}
