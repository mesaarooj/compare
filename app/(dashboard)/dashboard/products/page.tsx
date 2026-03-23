import { adminApi } from '@/lib/admin-api/client';
import { CmsDataTable, type CmsColumn } from '@/components/dashboard/cms-data-table';
import { deleteProduct } from '@/lib/admin-api/actions';

interface AdminProduct {
  id: number;
  name: string;
  slug: string;
  publish_state: string;
  category: number;
}

const columns: CmsColumn<AdminProduct>[] = [
  { label: 'Name', accessor: 'name' },
  { label: 'Slug', accessor: 'slug', className: 'font-mono text-xs' },
];

export default async function ProductsPage() {
  const res = await adminApi.get<AdminProduct[]>('/products/');
  const rows = res.ok && Array.isArray(res.data) ? res.data : [];

  return (
    <CmsDataTable
      title="Products"
      description="Manage financial products."
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.slug}
      editHref={(r) => `/dashboard/products/${r.slug}`}
      deleteAction={deleteProduct}
      deleteSlug={(r) => r.slug}
      addHref="/dashboard/products/new"
      addLabel="Add product"
      publishStateKey="publish_state"
    />
  );
}
