'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';
import { createProduct } from '@/lib/admin-api/actions';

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

const initialValues: Record<string, unknown> = {
  name: '',
  slug: '',
  category: '',
  summary: '',
  publish_state: 'draft',
  features: {},
};

export default function NewProductPage() {
  return (
    <CmsForm
      title="New Product"
      description="Create a new financial product."
      backHref="/dashboard/products"
      fields={fields}
      initialValues={initialValues}
      onSubmit={createProduct}
      submitLabel="Create"
    />
  );
}
