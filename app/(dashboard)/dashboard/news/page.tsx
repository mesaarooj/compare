import { adminApi } from '@/lib/admin-api/client';
import { CmsDataTable, type CmsColumn } from '@/components/dashboard/cms-data-table';
import { deleteNews } from '@/lib/admin-api/actions';

interface AdminNews {
  id: number;
  title: string;
  slug: string;
  publish_state: string;
}

const columns: CmsColumn<AdminNews>[] = [
  { label: 'Title', accessor: 'title' },
  { label: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
];

export default async function NewsPage() {
  const res = await adminApi.get<AdminNews[]>('/news/');
  const rows = res.ok && Array.isArray(res.data) ? res.data : [];

  return (
    <CmsDataTable
      title="News"
      description="Manage news articles."
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.slug}
      editHref={(r) => `/dashboard/news/${r.slug}`}
      deleteAction={deleteNews}
      deleteSlug={(r) => r.slug}
      addHref="/dashboard/news/new"
      addLabel="Add article"
      publishStateKey="publish_state"
    />
  );
}
