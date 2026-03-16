import { readFile } from 'node:fs/promises';
import path from 'node:path';

const DATA_SOURCE = process.env.DATA_SOURCE ?? 'json';

/**
 * Central data access boundary.
 *
 * Today it reads local JSON files from /data.
 * Later you can switch DATA_SOURCE=api and point API_BASE_URL at a REST backend.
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

  const response = await fetch(`${baseUrl}/${resource}`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${resource} from API`);
  }

  return response.json() as Promise<T>;
}
