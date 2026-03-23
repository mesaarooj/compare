import { notFound } from 'next/navigation';

import { adminApi } from '@/lib/admin-api/client';
import { updateAward, deleteAward } from '@/lib/admin-api/actions';
import { AwardEditForm } from './edit-form';

export default async function EditAwardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await adminApi.get<Record<string, unknown>>(`/awards/${slug}/`);

  if (!res.ok) notFound();

  return (
    <AwardEditForm
      slug={slug}
      award={res.data}
      updateAction={updateAward}
      deleteAction={deleteAward}
    />
  );
}
