import { cookies } from 'next/headers';

const ADMIN_API_URL =
  process.env.ADMIN_API_URL ?? 'http://localhost:8000/api/v1/admin';

const ACCESS_COOKIE = 'fincompare-admin-access';
const REFRESH_COOKIE = 'fincompare-admin-refresh';

export { ACCESS_COOKIE, REFRESH_COOKIE };

async function getAccessToken(): Promise<string | undefined> {
  const jar = await cookies();
  return jar.get(ACCESS_COOKIE)?.value;
}

async function getRefreshToken(): Promise<string | undefined> {
  const jar = await cookies();
  return jar.get(REFRESH_COOKIE)?.value;
}

async function refreshAccessToken(): Promise<string | null> {
  const refresh = await getRefreshToken();
  if (!refresh) return null;

  const res = await fetch(`${ADMIN_API_URL}/auth/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) return null;

  const data = (await res.json()) as { access: string };
  return data.access;
}

async function authHeaders(): Promise<Record<string, string>> {
  let token = await getAccessToken();

  if (!token) {
    const refreshed = await refreshAccessToken();
    if (refreshed) token = refreshed;
  }

  return token
    ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
    : { 'Content-Type': 'application/json' };
}

export interface ApiResult<T = unknown> {
  ok: boolean;
  status: number;
  data: T;
}

async function request<T = unknown>(
  path: string,
  init: RequestInit = {},
): Promise<ApiResult<T>> {
  const headers = { ...(await authHeaders()), ...(init.headers as Record<string, string>) };
  const url = `${ADMIN_API_URL}${path.startsWith('/') ? path : `/${path}`}`;

  let res = await fetch(url, { ...init, headers, cache: 'no-store' });

  if (res.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      headers.Authorization = `Bearer ${newToken}`;
      res = await fetch(url, { ...init, headers, cache: 'no-store' });
    }
  }

  const text = await res.text();
  let data: T;
  try {
    data = JSON.parse(text) as T;
  } catch {
    data = text as unknown as T;
  }

  return { ok: res.ok, status: res.status, data };
}

export const adminApi = {
  get: <T = unknown>(path: string) => request<T>(path, { method: 'GET' }),

  post: <T = unknown>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'POST',
      body: body != null ? JSON.stringify(body) : undefined,
    }),

  put: <T = unknown>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'PUT',
      body: body != null ? JSON.stringify(body) : undefined,
    }),

  patch: <T = unknown>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'PATCH',
      body: body != null ? JSON.stringify(body) : undefined,
    }),

  delete: <T = unknown>(path: string) => request<T>(path, { method: 'DELETE' }),

  login: async (email: string, password: string) => {
    const res = await fetch(`${ADMIN_API_URL}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = (await res.json()) as {
      access?: string;
      refresh?: string;
      user?: { id: number; email: string; first_name: string; last_name: string; is_staff: boolean };
      detail?: string;
    };

    return { ok: res.ok, status: res.status, data };
  },
};
