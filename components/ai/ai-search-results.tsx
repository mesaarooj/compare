'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  HelpCircle,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  X,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';
import type { AIProductResult, AISearchResults as AISearchResultsType, SearchIntent } from '@/lib/hooks/use-ai-search';
import { StreamingText } from './streaming-text';

interface AISearchResultsProps {
  intent: SearchIntent | null;
  results: AISearchResultsType | null;
  summary: string;
  clarification: string | null;
  isSearching: boolean;
  isStreaming: boolean;
  elapsedMs: number | null;
  error: string | null;
  onReset?: () => void;
}

export function AISearchResults({
  intent,
  results,
  summary,
  clarification,
  isSearching,
  isStreaming,
  elapsedMs,
  error,
  onReset,
}: AISearchResultsProps) {
  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-medium text-red-800">Something went wrong</p>
        <p className="mt-1 text-sm text-red-600">{error}</p>
      </div>
    );
  }

  if (isSearching && !results) {
    return <SearchSkeleton />;
  }

  if (!results && !clarification) return null;

  return (
    <div className="space-y-6">
      {intent && <IntentPills intent={intent} onReset={onReset} />}

      {clarification && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="flex items-center gap-2 font-medium text-amber-900">
            <HelpCircle className="h-4 w-4" />
            Need more details
          </p>
          <p className="mt-2 text-sm text-amber-800">{clarification}</p>
        </div>
      )}

      {(summary || isStreaming) && (
        <Card className="overflow-hidden border-blue-100 bg-gradient-to-br from-blue-50/50 to-white">
          <CardContent className="pt-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-900">AI Summary</span>
              {isStreaming && (
                <span className="text-[11px] text-blue-500">generating...</span>
              )}
            </div>
            <StreamingText text={summary} isStreaming={isStreaming} />
            <p className="mt-3 text-[11px] text-slate-400">
              AI-generated summary. Verify details before making decisions.
            </p>
          </CardContent>
        </Card>
      )}

      {results && results.products.length > 0 && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              {results.total} product{results.total !== 1 ? 's' : ''} found
            </h2>
            {elapsedMs != null && (
              <span className="text-xs text-slate-400">{(elapsedMs / 1000).toFixed(1)}s</span>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.products.map((product) => (
              <ProductResultCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {results && results.guides.length > 0 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900">
            <BookOpen className="h-4 w-4 text-slate-500" />
            Related guides
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {results.guides.map((guide) => (
              <Link
                key={guide.id}
                href={`/guides/${guide.slug}`}
                className="surface group rounded-2xl p-4 transition hover:border-blue-200 hover:shadow-sm"
              >
                <p className="font-medium text-slate-900 group-hover:text-blue-700">{guide.name}</p>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">{guide.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {results && results.faqs.length > 0 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900">
            <HelpCircle className="h-4 w-4 text-slate-500" />
            Related FAQs
          </h3>
          <div className="space-y-3">
            {results.faqs.map((faq) => (
              <div key={faq.id} className="surface rounded-2xl p-4">
                <p className="font-medium text-slate-900">{faq.question}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {faq.answer.slice(0, 200)}
                  {faq.answer.length > 200 ? '...' : ''}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function IntentPills({ intent, onReset }: { intent: SearchIntent; onReset?: () => void }) {
  const pills: Array<{ label: string; value: string }> = [];

  if (intent.domain) pills.push({ label: 'Category', value: intent.domain.replace(/-/g, ' ') });
  if (intent.intent) pills.push({ label: 'Intent', value: intent.intent });
  if (intent.filters.max_rate) pills.push({ label: 'Max rate', value: `${intent.filters.max_rate}%` });
  if (intent.filters.max_fee) pills.push({ label: 'Max fee', value: `$${intent.filters.max_fee}` });
  if (intent.filters.provider) pills.push({ label: 'Provider', value: String(intent.filters.provider) });
  if (intent.sort) pills.push({ label: 'Sort', value: intent.sort.replace(/_/g, ' ') });

  if (pills.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-slate-500">AI understood:</span>
      {pills.map((pill) => (
        <Badge key={pill.label} variant="outline" className="gap-1 text-xs">
          <span className="text-slate-400">{pill.label}:</span>
          <span className="capitalize">{pill.value}</span>
        </Badge>
      ))}
      {onReset && (
        <button
          onClick={onReset}
          className="ml-1 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

function ProductResultCard({ product }: { product: AIProductResult }) {
  return (
    <Card className="group flex flex-col justify-between transition hover:border-blue-200 hover:shadow-md">
      <CardContent className="space-y-3 pt-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500">{product.provider_name}</p>
            <h3 className="mt-1 truncate font-semibold text-slate-900 group-hover:text-blue-700">
              {product.name}
            </h3>
          </div>
          {product.is_featured && (
            <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />
          )}
        </div>

        {(product.primary_rate || product.primary_fee) && (
          <div className="flex items-baseline gap-4">
            {product.primary_rate && (
              <div>
                <span className="text-2xl font-bold tracking-tight text-slate-900">
                  {product.primary_rate}%
                </span>
                <span className="ml-1 text-xs text-slate-500">
                  {product.primary_rate_type ?? 'rate'}
                </span>
              </div>
            )}
            {product.primary_fee && (
              <div>
                <span className="text-lg font-semibold text-slate-700">
                  ${product.primary_fee}
                </span>
                <span className="ml-1 text-xs text-slate-500">
                  {product.primary_fee_type ?? 'fee'}
                </span>
              </div>
            )}
          </div>
        )}

        {product.summary && (
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{product.summary}</p>
        )}

        {product.highlight_features.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {product.highlight_features.slice(0, 3).map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700"
              >
                <TrendingUp className="h-3 w-3" />
                {f}
              </span>
            ))}
          </div>
        )}

        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {product.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5 text-[11px] text-slate-500"
              >
                <Tag className="h-2.5 w-2.5" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </CardContent>

      {product.clickout_url && (
        <div className="border-t border-slate-100 p-4">
          <a
            href={product.clickout_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View offer
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </Card>
  );
}

function SearchSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-7 w-24 animate-pulse rounded-full bg-slate-100" />
        ))}
      </div>
      <div className="h-40 animate-pulse rounded-2xl bg-blue-50/50" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-56 animate-pulse rounded-[1.5rem] bg-slate-50" />
        ))}
      </div>
    </div>
  );
}
