'use client';

import { useCallback, useRef, useState } from 'react';

import { streamSSE } from '@/lib/services/ai.service';

export interface SearchIntent {
  domain: string | null;
  intent: string;
  keywords: string[];
  filters: Record<string, unknown>;
  sort: string | null;
  limit: number;
  needs_clarification: boolean;
  clarification_question: string;
  raw_query: string;
}

export interface AIProductResult {
  id: string;
  name: string;
  slug: string;
  summary: string;
  provider_name: string | null;
  provider_slug: string | null;
  category_name: string | null;
  category_slug: string | null;
  primary_rate: string | null;
  primary_rate_type: string | null;
  primary_fee: string | null;
  primary_fee_type: string | null;
  tags: string[];
  badge_flags: string[];
  is_featured: boolean;
  is_sponsored: boolean;
  ranking_score: string;
  highlight_features: string[];
  clickout_url: string;
  disclaimer_text: string;
}

export interface AISearchResults {
  products: AIProductResult[];
  guides: Array<{ id: string; name: string; slug: string; excerpt: string }>;
  faqs: Array<{ id: string; question: string; answer: string; slug: string }>;
  total: number;
  domain: string | null;
}

export interface AISearchState {
  query: string;
  intent: SearchIntent | null;
  results: AISearchResults | null;
  summary: string;
  clarification: string | null;
  isSearching: boolean;
  isStreaming: boolean;
  error: string | null;
  elapsedMs: number | null;
}

const INITIAL_STATE: AISearchState = {
  query: '',
  intent: null,
  results: null,
  summary: '',
  clarification: null,
  isSearching: false,
  isStreaming: false,
  error: null,
  elapsedMs: null,
};

export function useAISearch() {
  const [state, setState] = useState<AISearchState>(INITIAL_STATE);
  const abortRef = useRef<AbortController | null>(null);

  const search = useCallback((query: string, limit = 10) => {
    if (!query.trim()) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState({
      ...INITIAL_STATE,
      query,
      isSearching: true,
    });

    streamSSE(
      'search/',
      { query, limit },
      {
        onEvent(event, data) {
          switch (event) {
            case 'intent':
              setState((s) => ({ ...s, intent: data as SearchIntent }));
              break;
            case 'results':
              setState((s) => ({
                ...s,
                results: data as AISearchResults,
                isSearching: false,
                isStreaming: true,
              }));
              break;
            case 'clarification':
              setState((s) => ({
                ...s,
                clarification: (data as { question: string }).question,
                isSearching: false,
              }));
              break;
            case 'token':
              setState((s) => ({
                ...s,
                summary: s.summary + (data as { text: string }).text,
              }));
              break;
            case 'done':
              setState((s) => ({
                ...s,
                isStreaming: false,
                isSearching: false,
                elapsedMs: (data as { elapsed_ms: number }).elapsed_ms,
              }));
              break;
          }
        },
        onError(err) {
          setState((s) => ({
            ...s,
            isSearching: false,
            isStreaming: false,
            error: err.message,
          }));
        },
        onDone() {
          setState((s) => ({ ...s, isSearching: false, isStreaming: false }));
        },
      },
      controller.signal,
    );
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState(INITIAL_STATE);
  }, []);

  return { ...state, search, reset };
}
