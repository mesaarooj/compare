'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';

const fields: CmsFieldDef[] = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'author', label: 'Author ID', type: 'number', helpText: 'Numeric ID of the author' },
  { name: 'excerpt', label: 'Excerpt', type: 'textarea', rows: 3 },
  { name: 'read_time', label: 'Read time', type: 'text', placeholder: '5 min read' },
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
    name: 'schema_payload',
    label: 'Content payload (JSON)',
    type: 'json',
    rows: 20,
    helpText: 'Full editorial content: content sections, categorySlugs, tags, coverLabel, featured, seo, etc.',
  },
];

interface GuideEditFormProps {
  slug: string;
  guide: Record<string, unknown>;
  updateAction: (slug: string, data: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
  deleteAction: (slug: string) => Promise<{ ok: boolean }>;
}

export function GuideEditForm({ slug, guide, updateAction, deleteAction }: GuideEditFormProps) {
  return (
    <CmsForm
      title={`Edit: ${guide.title}`}
      backHref="/dashboard/guides"
      fields={fields}
      initialValues={guide}
      onSubmit={(values) => updateAction(slug, values)}
      onDelete={() => deleteAction(slug)}
    />
  );
}
