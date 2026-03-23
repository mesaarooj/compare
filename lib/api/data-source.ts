import { readFile } from 'node:fs/promises';
import path from 'node:path';

const DATA_SOURCE = process.env.DATA_SOURCE ?? 'json';

/**
 * Central data access boundary.
 *
 * DATA_SOURCE=json  → reads local JSON files from /data.
 * DATA_SOURCE=api   → fetches from the Django BFF at API_BASE_URL.
 */
export async function getData<T>(resource: string): Promise<T> {
  if (DATA_SOURCE === 'api') {
    return fetchFromApi<T>(resource);
  }

  return readFromJson<T>(resource);
}

async function readFromJson<T>(resource: string): Promise<T> {
  const filePath = path.join(process.cwd(), 'data', `${resource}.json`);
  const raw = await readFile(filePath, 'utf-8');
  return JSON.parse(raw) as T;
}

async function fetchFromApi<T>(resource: string): Promise<T> {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error('API_BASE_URL must be defined when DATA_SOURCE=api');
  }

  const url = `${baseUrl}/${resource}/`;

  const response = await fetch(url, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(
      `Failed to fetch ${resource} from API (${response.status}): ${body.slice(0, 200)}`,
    );
  }

  return response.json() as Promise<T>;
}
