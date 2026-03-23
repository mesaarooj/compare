'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';
import { createNews } from '@/lib/admin-api/actions';

const fields: CmsFieldDef[] = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'author', label: 'Author ID', type: 'number', helpText: 'Numeric ID of the author' },
  { name: 'excerpt', label: 'Excerpt', type: 'textarea', rows: 3 },
  { name: 'read_time', label: 'Read time', type: 'text', placeholder: '3 min read' },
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
    helpText: 'Full news content: content sections, categorySlugs, tags, coverLabel, featured, seo, etc.',
  },
];

const initialValues: Record<string, unknown> = {
  title: '',
  slug: '',
  author: '',
  excerpt: '',
  read_time: '',
  publish_state: 'draft',
  schema_payload: {},
};

export default function NewNewsPage() {
  return (
    <CmsForm
      title="New News Article"
      description="Create a new news article."
      backHref="/dashboard/news"
      fields={fields}
      initialValues={initialValues}
      onSubmit={createNews}
      submitLabel="Create"
    />
  );
}
