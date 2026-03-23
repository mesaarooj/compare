'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';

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

interface AwardEditFormProps {
  slug: string;
  award: Record<string, unknown>;
  updateAction: (slug: string, data: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
  deleteAction: (slug: string) => Promise<{ ok: boolean }>;
}

export function AwardEditForm({ slug, award, updateAction, deleteAction }: AwardEditFormProps) {
  return (
    <CmsForm
      title={`Edit: ${award.name}`}
      backHref="/dashboard/awards"
      fields={fields}
      initialValues={award}
      onSubmit={(values) => updateAction(slug, values)}
      onDelete={() => deleteAction(slug)}
    />
  );
}
