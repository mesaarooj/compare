import { notFound } from 'next/navigation';

import { adminApi } from '@/lib/admin-api/client';
import { updateCategory, deleteCategory } from '@/lib/admin-api/actions';
import { CategoryEditForm } from './edit-form';

interface AdminCategory {
  id: number;
  name: string;
  slug: string;
  icon: string;
  summary: string;
  long_description: string;
  publish_state: string;
  listing_configuration: Record<string, unknown>;
  meta_title: string;
  meta_description: string;
}

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await adminApi.get<AdminCategory>(`/categories/${slug}/`);

  if (!res.ok) notFound();

  const category = res.data;

  return (
    <CategoryEditForm
      slug={slug}
      category={category}
      updateAction={updateCategory}
      deleteAction={deleteCategory}
    />
  );
}
