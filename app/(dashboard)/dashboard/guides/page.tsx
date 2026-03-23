import { adminApi } from '@/lib/admin-api/client';
import { CmsDataTable, type CmsColumn } from '@/components/dashboard/cms-data-table';
import { deleteGuide } from '@/lib/admin-api/actions';

interface AdminGuide {
  id: number;
  title: string;
  slug: string;
  publish_state: string;
  author_name: string;
}

const columns: CmsColumn<AdminGuide>[] = [
  { label: 'Title', accessor: 'title' },
  { label: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
];

export default async function GuidesPage() {
  const res = await adminApi.get<AdminGuide[]>('/guides/');
  const rows = res.ok && Array.isArray(res.data) ? res.data : [];

  return (
    <CmsDataTable
      title="Guides"
      description="Manage how-to guides and educational content."
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.slug}
      editHref={(r) => `/dashboard/guides/${r.slug}`}
      deleteAction={deleteGuide}
      deleteSlug={(r) => r.slug}
      addHref="/dashboard/guides/new"
      addLabel="Add guide"
      publishStateKey="publish_state"
    />
  );
}
