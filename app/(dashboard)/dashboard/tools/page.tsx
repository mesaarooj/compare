import { adminApi } from '@/lib/admin-api/client';
import { CmsDataTable, type CmsColumn } from '@/components/dashboard/cms-data-table';
import { deleteTool } from '@/lib/admin-api/actions';

interface AdminTool {
  id: number;
  name: string;
  slug: string;
  icon: string;
  featured: boolean;
  publish_state: string;
}

const columns: CmsColumn<AdminTool>[] = [
  { label: 'Name', accessor: 'name' },
  { label: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
  { label: 'Icon', accessor: 'icon' },
  { label: 'Featured', accessor: (r) => (r.featured ? 'Yes' : 'No') },
];

export default async function ToolsPage() {
  const res = await adminApi.get<AdminTool[]>('/tools/');
  const rows = res.ok && Array.isArray(res.data) ? res.data : [];

  return (
    <CmsDataTable
      title="Tools"
      description="Manage calculator tools."
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.slug}
      editHref={(r) => `/dashboard/tools/${r.slug}`}
      deleteAction={deleteTool}
      deleteSlug={(r) => r.slug}
      addHref="/dashboard/tools/new"
      addLabel="Add tool"
      publishStateKey="publish_state"
    />
  );
}
