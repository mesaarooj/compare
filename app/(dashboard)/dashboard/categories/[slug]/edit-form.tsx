'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';

const fields: CmsFieldDef[] = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'icon', label: 'Icon', type: 'text', placeholder: 'e.g. CreditCard' },
  { name: 'summary', label: 'Summary', type: 'textarea', rows: 3 },
  { name: 'long_description', label: 'Long description', type: 'textarea', rows: 5 },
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
    name: 'listing_configuration',
    label: 'Listing configuration (JSON)',
    type: 'json',
    rows: 16,
    helpText: 'Frontend display config: heroTitle, heroDescription, tagline, highlights, stats, featuredProductIds, guideIds, toolIds, faqs, seo',
  },
];

interface CategoryEditFormProps {
  slug: string;
  category: Record<string, unknown>;
  updateAction: (slug: string, data: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
  deleteAction: (slug: string) => Promise<{ ok: boolean }>;
}

export function CategoryEditForm({ slug, category, updateAction, deleteAction }: CategoryEditFormProps) {
  return (
    <CmsForm
      title={`Edit: ${category.name}`}
      backHref="/dashboard/categories"
      fields={fields}
      initialValues={category}
      onSubmit={(values) => updateAction(slug, values)}
      onDelete={() => deleteAction(slug)}
    />
  );
}
