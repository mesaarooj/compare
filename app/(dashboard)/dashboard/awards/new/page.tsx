'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';
import { createAward } from '@/lib/admin-api/actions';

const fields: CmsFieldDef[] = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'description', label: 'Description', type: 'textarea', rows: 4 },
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
    name: 'og_title',
    label: 'Award payload (JSON in og_title)',
    type: 'json',
    rows: 16,
    helpText: 'Rich award data: year, badgeLabel, summary, categories, winners, methodology, etc.',
  },
];

const initialValues: Record<string, unknown> = {
  name: '',
  slug: '',
  description: '',
  publish_state: 'draft',
  og_title: {},
};

export default function NewAwardPage() {
  return (
    <CmsForm
      title="New Award"
      description="Create a new award program."
      backHref="/dashboard/awards"
      fields={fields}
      initialValues={initialValues}
      onSubmit={createAward}
      submitLabel="Create"
    />
  );
}
