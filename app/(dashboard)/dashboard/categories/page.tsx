import { adminApi } from '@/lib/admin-api/client';
import { CmsDataTable, type CmsColumn } from '@/components/dashboard/cms-data-table';
import { deleteCategory } from '@/lib/admin-api/actions';

interface AdminCategory {
  id: number;
  name: string;
  slug: string;
  icon: string;
  publish_state: string;
  summary: string;
}

const columns: CmsColumn<AdminCategory>[] = [
  { label: 'Name', accessor: 'name' },
  { label: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
  { label: 'Icon', accessor: 'icon' },
];

export default async function CategoriesPage() {
  const res = await adminApi.get<AdminCategory[]>('/categories/');
  const rows = res.ok && Array.isArray(res.data) ? res.data : [];

  return (
    <CmsDataTable
      title="Categories"
      description="Manage financial product categories."
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.slug}
      editHref={(r) => `/dashboard/categories/${r.slug}`}
      deleteAction={deleteCategory}
      deleteSlug={(r) => r.slug}
      addHref="/dashboard/categories/new"
      addLabel="Add category"
      publishStateKey="publish_state"
    />
  );
}
