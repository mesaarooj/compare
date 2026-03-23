'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';

const fields: CmsFieldDef[] = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'category', label: 'Category ID', type: 'number', required: true, helpText: 'Numeric ID of the parent category' },
  { name: 'summary', label: 'Summary', type: 'textarea', rows: 3 },
  {
    name: 'publish_state',
    label: 'Publish state',
    type: 'select',
    options: [
      { label: 'Draft', value: 'draft' },
      { label: 'Published', value: 'published' },
      { label: 'Archived', value: 'archived' },
    ],
  },
  {
    name: 'features',
    label: 'Features (JSON)',
    type: 'json',
    rows: 16,
    helpText: 'Frontend product features: heroMetric, secondaryMetric, score, featured, awardBadge, comparisonPoints, features, tags, ctaLabel, etc.',
  },
];

interface ProductEditFormProps {
  slug: string;
  product: Record<string, unknown>;
  updateAction: (slug: string, data: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
  deleteAction: (slug: string) => Promise<{ ok: boolean }>;
}

export function ProductEditForm({ slug, product, updateAction, deleteAction }: ProductEditFormProps) {
  return (
    <CmsForm
      title={`Edit: ${product.name}`}
      backHref="/dashboard/products"
      fields={fields}
      initialValues={product}
      onSubmit={(values) => updateAction(slug, values)}
      onDelete={() => deleteAction(slug)}
    />
  );
}
