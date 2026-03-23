import { notFound } from 'next/navigation';

import { adminApi } from '@/lib/admin-api/client';
import { updateNews, deleteNews } from '@/lib/admin-api/actions';
import { NewsEditForm } from './edit-form';

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await adminApi.get<Record<string, unknown>>(`/news/${slug}/`);

  if (!res.ok) notFound();

  return (
    <NewsEditForm
      slug={slug}
      news={res.data}
      updateAction={updateNews}
      deleteAction={deleteNews}
    />
  );
}
