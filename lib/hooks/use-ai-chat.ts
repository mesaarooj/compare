'use client';

import { useCallback, useRef, useState } from 'react';

import { streamSSE } from '@/lib/services/ai.service';
import type { AIProductResult } from './use-ai-search';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  products?: AIProductResult[];
  timestamp: number;
}

interface ChatState {
  messages: ChatMessage[];
  isStreaming: boolean;
  error: string | null;
}

let _msgId = 0;
function nextId(): string {
  return `msg-${++_msgId}-${Date.now()}`;
}

export function useAIChat() {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isStreaming: false,
    error: null,
  });
  const abortRef = useRef<AbortController | null>(null);

  const send = useCallback((message: string) => {
    if (!message.trim()) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const userMsg: ChatMessage = {
      id: nextId(),
      role: 'user',
      content: message,
      timestamp: Date.now(),
    };

    const assistantId = nextId();
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
    };

    setState((s) => ({
      ...s,
      messages: [...s.messages, userMsg, assistantMsg],
      isStreaming: true,
      error: null,
    }));

    const history = state.messages
      .filter((m) => m.content)
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    streamSSE(
      'chat/',
      { message, history },
      {
        onEvent(event, data) {
          switch (event) {
            case 'token':
              setState((s) => ({
                ...s,
                messages: s.messages.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + (data as { text: string }).text }
                    : m,
                ),
              }));
              break;
            case 'products':
              setState((s) => ({
                ...s,
                messages: s.messages.map((m) =>
                  m.id === assistantId
                    ? { ...m, products: data as AIProductResult[] }
                    : m,
                ),
              }));
              break;
            case 'done':
              setState((s) => ({ ...s, isStreaming: false }));
              break;
          }
        },
        onError(err) {
          setState((s) => ({
            ...s,
            isStreaming: false,
            error: err.message,
            messages: s.messages.map((m) =>
              m.id === assistantId
                ? { ...m, content: m.content || 'Sorry, I encountered an error. Please try again.' }
                : m,
            ),
          }));
        },
        onDone() {
          setState((s) => ({ ...s, isStreaming: false }));
        },
      },
      controller.signal,
    );
  }, [state.messages]);

  const clear = useCallback(() => {
    abortRef.current?.abort();
    setState({ messages: [], isStreaming: false, error: null });
  }, []);

  return { ...state, send, clear };
}
