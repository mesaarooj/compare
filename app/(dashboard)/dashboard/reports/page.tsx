import { adminApi } from '@/lib/admin-api/client';
import { CmsDataTable, type CmsColumn } from '@/components/dashboard/cms-data-table';
import { deleteReport } from '@/lib/admin-api/actions';

interface AdminReport {
  id: number;
  title: string;
  slug: string;
  publish_state: string;
}

const columns: CmsColumn<AdminReport>[] = [
  { label: 'Title', accessor: 'title' },
  { label: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
];

export default async function ReportsPage() {
  const res = await adminApi.get<AdminReport[]>('/reports/');
  const rows = res.ok && Array.isArray(res.data) ? res.data : [];

  return (
    <CmsDataTable
      title="Reports"
      description="Manage research reports and analyses."
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.slug}
      editHref={(r) => `/dashboard/reports/${r.slug}`}
      deleteAction={deleteReport}
      deleteSlug={(r) => r.slug}
      addHref="/dashboard/reports/new"
      addLabel="Add report"
      publishStateKey="publish_state"
    />
  );
}
