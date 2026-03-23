import { adminApi } from '@/lib/admin-api/client';
import { CmsDataTable, type CmsColumn } from '@/components/dashboard/cms-data-table';
import { deleteAward } from '@/lib/admin-api/actions';

interface AdminAward {
  id: number;
  name: string;
  slug: string;
  publish_state: string;
}

const columns: CmsColumn<AdminAward>[] = [
  { label: 'Name', accessor: 'name' },
  { label: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
];

export default async function AwardsPage() {
  const res = await adminApi.get<AdminAward[]>('/awards/');
  const rows = res.ok && Array.isArray(res.data) ? res.data : [];

  return (
    <CmsDataTable
      title="Awards"
      description="Manage award programs and winners."
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.slug}
      editHref={(r) => `/dashboard/awards/${r.slug}`}
      deleteAction={deleteAward}
      deleteSlug={(r) => r.slug}
      addHref="/dashboard/awards/new"
      addLabel="Add award"
      publishStateKey="publish_state"
    />
  );
}
