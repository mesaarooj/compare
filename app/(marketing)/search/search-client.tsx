'use client';

import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

import { AISearchBar } from '@/components/ai/ai-search-bar';
import { AISearchResults } from '@/components/ai/ai-search-results';
import { useAISearch } from '@/lib/hooks/use-ai-search';

interface AISearchPageProps {
  initialQuery: string;
}

export function AISearchPage({ initialQuery }: AISearchPageProps) {
  const { query, intent, results, summary, clarification, isSearching, isStreaming, elapsedMs, error, search, reset } =
    useAISearch();
  const hasSearched = useRef(false);

  useEffect(() => {
    if (initialQuery && !hasSearched.current) {
      hasSearched.current = true;
      search(initialQuery);
    }
  }, [initialQuery, search]);

  return (
    <div className="container-page py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="eyebrow mb-4 inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Search
          </span>
          <h1 className="heading-xl text-slate-950">
            Find the <span className="text-gradient">perfect</span> product
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Ask in plain English. Our AI understands what you need and finds the best matches.
          </p>
        </div>

        <AISearchBar
          defaultValue={initialQuery}
          autoFocus={!initialQuery}
          onSearch={search}
          className="mb-8"
        />

        <AISearchResults
          intent={intent}
          results={results}
          summary={summary}
          clarification={clarification}
          isSearching={isSearching}
          isStreaming={isStreaming}
          elapsedMs={elapsedMs}
          error={error}
          onReset={reset}
        />

        {!query && !results && (
          <div className="mt-12 text-center">
            <p className="text-sm font-medium text-slate-500">Try searching for:</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {[
                'Best home loan under 5%',
                'Credit cards with rewards',
                'Cheapest car insurance',
                'High interest savings account',
                'Compare laptops under $1500',
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => search(suggestion)}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
