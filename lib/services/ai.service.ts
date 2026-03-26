const AI_BASE_URL = process.env.NEXT_PUBLIC_AI_API_URL ?? 'http://localhost:8000/api/v1/public/ai';

export interface SSECallbacks {
  onEvent: (event: string, data: unknown) => void;
  onError?: (error: Error) => void;
  onDone?: () => void;
}

export function streamSSE(
  endpoint: string,
  body: Record<string, unknown>,
  callbacks: SSECallbacks,
  signal?: AbortSignal,
): void {
  const url = `${AI_BASE_URL}/${endpoint}`;

  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`AI request failed: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        let currentEvent = '';
        for (const line of lines) {
          if (line.startsWith('event: ')) {
            currentEvent = line.slice(7).trim();
          } else if (line.startsWith('data: ') && currentEvent) {
            const raw = line.slice(6);
            try {
              const data = JSON.parse(raw);
              callbacks.onEvent(currentEvent, data);
            } catch {
              callbacks.onEvent(currentEvent, raw);
            }
            currentEvent = '';
          }
        }
      }

      callbacks.onDone?.();
    })
    .catch((err: Error) => {
      if (err.name === 'AbortError') return;
      callbacks.onError?.(err);
    });
}

export async function checkAIHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${AI_BASE_URL}/health/`, { next: { revalidate: 30 } });
    if (!res.ok) return false;
    const data = await res.json();
    return data.ollama_available === true;
  } catch {
    return false;
  }
}
