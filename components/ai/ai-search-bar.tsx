'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sparkles, X, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

const PLACEHOLDER_QUERIES = [
  'Best home loan under 5% for first home buyers...',
  'Compare credit cards with no annual fee...',
  'Cheapest car insurance for young drivers...',
  'Top savings accounts with highest interest...',
  'Find laptops under $1500 for students...',
  'Compare term deposits over 12 months...',
];

interface AISearchBarProps {
  className?: string;
  defaultValue?: string;
  autoFocus?: boolean;
  onSearch?: (query: string) => void;
}

export function AISearchBar({ className, defaultValue = '', autoFocus, onSearch }: AISearchBarProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(defaultValue);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (!isAnimating) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % PLACEHOLDER_QUERIES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isAnimating]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    setIsAnimating(false);
    if (onSearch) {
      onSearch(q);
    } else {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  function handleClear() {
    setQuery('');
    setIsAnimating(true);
    inputRef.current?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'surface relative flex items-center gap-3 rounded-[1.5rem] p-2 shadow-lg shadow-slate-200/60 transition-shadow focus-within:shadow-xl focus-within:shadow-blue-100/40',
        className,
      )}
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsAnimating(false);
          }}
          onFocus={() => setIsAnimating(false)}
          onBlur={() => {
            if (!query) setIsAnimating(true);
          }}
          placeholder={PLACEHOLDER_QUERIES[placeholderIndex]}
          autoFocus={autoFocus}
          className="h-12 w-full rounded-[1.25rem] border-0 bg-transparent pl-11 pr-10 text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <span className="hidden items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 sm:flex">
          <Sparkles className="h-3 w-3" />
          AI
        </span>
        <kbd className="hidden rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-500 lg:inline-block">
          ⌘K
        </kbd>
        <Button type="submit" size="sm" className="min-w-[5rem]">
          Search
        </Button>
      </div>
    </form>
  );
}
