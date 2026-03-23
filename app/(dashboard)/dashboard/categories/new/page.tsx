'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';
import { createCategory } from '@/lib/admin-api/actions';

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

const initialValues: Record<string, unknown> = {
  name: '',
  slug: '',
  icon: '',
  summary: '',
  long_description: '',
  publish_state: 'draft',
  listing_configuration: {},
};

export default function NewCategoryPage() {
  return (
    <CmsForm
      title="New Category"
      description="Create a new financial product category."
      backHref="/dashboard/categories"
      fields={fields}
      initialValues={initialValues}
      onSubmit={createCategory}
      submitLabel="Create"
    />
  );
}
