'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, CornerDownLeft, Sparkles, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import { useAIChat } from '@/lib/hooks/use-ai-chat';
import { AIChatMessageBubble } from './ai-chat-message';
import { AIChatTrigger } from './ai-chat-trigger';

const QUICK_ACTIONS = [
  'Compare home loans under 5%',
  'Best credit card with no annual fee',
  'Explain income protection insurance',
  'Find high-interest savings accounts',
];

export function AIChatPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { messages, isStreaming, error, send, clear } = useAIChat();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || isStreaming) return;
    setInput('');
    send(q);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  function handleQuickAction(action: string) {
    setInput('');
    send(action);
  }

  return (
    <>
      <AIChatTrigger isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />

      <div
        className={cn(
          'fixed bottom-24 right-6 z-50 flex w-[400px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white shadow-2xl shadow-slate-300/40 transition-all duration-300',
          isOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0',
        )}
        style={{ height: 'min(600px, calc(100vh - 10rem))' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">FinCompare AI</h3>
              <p className="text-[11px] text-blue-100">Ask me about products, rates & more</p>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clear}
              className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              title="Clear conversation"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                <Bot className="h-6 w-6 text-blue-600" />
              </div>
              <p className="mt-4 text-center text-sm font-medium text-slate-900">
                How can I help you today?
              </p>
              <p className="mt-1 text-center text-xs text-slate-500">
                I can compare products, explain features, and find the best deals.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {QUICK_ACTIONS.map((action) => (
                  <button
                    key={action}
                    onClick={() => handleQuickAction(action)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, i) => (
                <AIChatMessageBubble
                  key={msg.id}
                  message={msg}
                  isStreaming={isStreaming && i === messages.length - 1 && msg.role === 'assistant'}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}

          {error && (
            <p className="mt-2 rounded-xl bg-red-50 p-3 text-xs text-red-600">{error}</p>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-slate-100 bg-slate-50/50 p-3">
          <form onSubmit={handleSubmit} className="flex items-end gap-2">
            <div className="relative flex-1">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about products, rates, or features..."
                rows={1}
                disabled={isStreaming}
                className="max-h-24 min-h-[2.5rem] w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50"
              />
            </div>
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isStreaming}
              className="h-10 w-10 shrink-0"
            >
              <CornerDownLeft className="h-4 w-4" />
            </Button>
          </form>
          <p className="mt-2 text-center text-[10px] text-slate-400">
            AI-generated responses. Not financial advice.
          </p>
        </div>
      </div>
    </>
  );
}
