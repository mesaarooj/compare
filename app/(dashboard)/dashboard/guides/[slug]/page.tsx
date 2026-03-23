import { notFound } from 'next/navigation';

import { adminApi } from '@/lib/admin-api/client';
import { updateGuide, deleteGuide } from '@/lib/admin-api/actions';
import { GuideEditForm } from './edit-form';

export default async function EditGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await adminApi.get<Record<string, unknown>>(`/guides/${slug}/`);

  if (!res.ok) notFound();

  return (
    <GuideEditForm
      slug={slug}
      guide={res.data}
      updateAction={updateGuide}
      deleteAction={deleteGuide}
    />
  );
}
