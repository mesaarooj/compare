import { notFound } from 'next/navigation';

import { adminApi } from '@/lib/admin-api/client';
import { updateProduct, deleteProduct } from '@/lib/admin-api/actions';
import { ProductEditForm } from './edit-form';

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await adminApi.get<Record<string, unknown>>(`/products/${slug}/`);

  if (!res.ok) notFound();

  return (
    <ProductEditForm
      slug={slug}
      product={res.data}
      updateAction={updateProduct}
      deleteAction={deleteProduct}
    />
  );
}
