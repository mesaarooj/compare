import { notFound } from 'next/navigation';

import { adminApi } from '@/lib/admin-api/client';
import { updateReport, deleteReport } from '@/lib/admin-api/actions';
import { ReportEditForm } from './edit-form';

export default async function EditReportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await adminApi.get<Record<string, unknown>>(`/reports/${slug}/`);

  if (!res.ok) notFound();

  return (
    <ReportEditForm
      slug={slug}
      report={res.data}
      updateAction={updateReport}
      deleteAction={deleteReport}
    />
  );
}
