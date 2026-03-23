import { notFound } from 'next/navigation';

import { adminApi } from '@/lib/admin-api/client';
import { updateTool, deleteTool } from '@/lib/admin-api/actions';
import { ToolEditForm } from './edit-form';

export default async function EditToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await adminApi.get<Record<string, unknown>>(`/tools/${slug}/`);

  if (!res.ok) notFound();

  return (
    <ToolEditForm
      slug={slug}
      tool={res.data}
      updateAction={updateTool}
      deleteAction={deleteTool}
    />
  );
}
