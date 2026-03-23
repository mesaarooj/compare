'use server';

import { revalidatePath } from 'next/cache';

import { adminApi } from './client';

type Result = { ok: boolean; error?: string };

async function mutate(
  method: 'post' | 'put' | 'patch' | 'delete',
  path: string,
  body?: unknown,
  revalidate?: string,
): Promise<Result> {
  const res =
    method === 'delete'
      ? await adminApi.delete(path)
      : await adminApi[method](path, body);

  if (revalidate) revalidatePath(revalidate);

  if (!res.ok) {
    const msg = typeof res.data === 'object' && res.data !== null
      ? JSON.stringify(res.data)
      : String(res.data);
    return { ok: false, error: msg };
  }

  return { ok: true };
}

// ── Categories ──────────────────────────────────────────────────────

export async function createCategory(data: Record<string, unknown>): Promise<Result> {
  return mutate('post', '/categories/', data, '/dashboard/categories');
}

export async function updateCategory(slug: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/categories/${slug}/`, data, '/dashboard/categories');
}

export async function deleteCategory(slug: string): Promise<Result> {
  return mutate('delete', `/categories/${slug}/`, undefined, '/dashboard/categories');
}

// ── Products ────────────────────────────────────────────────────────

export async function createProduct(data: Record<string, unknown>): Promise<Result> {
  return mutate('post', '/products/', data, '/dashboard/products');
}

export async function updateProduct(slug: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/products/${slug}/`, data, '/dashboard/products');
}

export async function deleteProduct(slug: string): Promise<Result> {
  return mutate('delete', `/products/${slug}/`, undefined, '/dashboard/products');
}

// ── Guides ──────────────────────────────────────────────────────────

export async function createGuide(data: Record<string, unknown>): Promise<Result> {
  return mutate('post', '/guides/', data, '/dashboard/guides');
}

export async function updateGuide(slug: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/guides/${slug}/`, data, '/dashboard/guides');
}

export async function deleteGuide(slug: string): Promise<Result> {
  return mutate('delete', `/guides/${slug}/`, undefined, '/dashboard/guides');
}

// ── News ────────────────────────────────────────────────────────────

export async function createNews(data: Record<string, unknown>): Promise<Result> {
  return mutate('post', '/news/', data, '/dashboard/news');
}

export async function updateNews(slug: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/news/${slug}/`, data, '/dashboard/news');
}

export async function deleteNews(slug: string): Promise<Result> {
  return mutate('delete', `/news/${slug}/`, undefined, '/dashboard/news');
}

// ── Reports ─────────────────────────────────────────────────────────

export async function createReport(data: Record<string, unknown>): Promise<Result> {
  return mutate('post', '/reports/', data, '/dashboard/reports');
}

export async function updateReport(slug: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/reports/${slug}/`, data, '/dashboard/reports');
}

export async function deleteReport(slug: string): Promise<Result> {
  return mutate('delete', `/reports/${slug}/`, undefined, '/dashboard/reports');
}

// ── Awards ──────────────────────────────────────────────────────────

export async function createAward(data: Record<string, unknown>): Promise<Result> {
  return mutate('post', '/awards/', data, '/dashboard/awards');
}

export async function updateAward(slug: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/awards/${slug}/`, data, '/dashboard/awards');
}

export async function deleteAward(slug: string): Promise<Result> {
  return mutate('delete', `/awards/${slug}/`, undefined, '/dashboard/awards');
}

// ── Tools ───────────────────────────────────────────────────────────

export async function createTool(data: Record<string, unknown>): Promise<Result> {
  return mutate('post', '/tools/', data, '/dashboard/tools');
}

export async function updateTool(slug: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/tools/${slug}/`, data, '/dashboard/tools');
}

export async function deleteTool(slug: string): Promise<Result> {
  return mutate('delete', `/tools/${slug}/`, undefined, '/dashboard/tools');
}

// ── Site Settings ───────────────────────────────────────────────────

export async function updateSiteSetting(key: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/site-settings/${key}/`, data, '/dashboard/site-content');
}

// ── Navigation ──────────────────────────────────────────────────────

export async function updateNavigation(key: string, data: Record<string, unknown>): Promise<Result> {
  return mutate('patch', `/navigation/${key}/`, data, '/dashboard/site-content');
}
