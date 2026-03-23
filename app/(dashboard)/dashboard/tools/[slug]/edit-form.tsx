'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';

const fields: CmsFieldDef[] = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'path', label: 'Path', type: 'text', placeholder: '/tools/mortgage-calculator' },
  { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
  { name: 'icon', label: 'Icon', type: 'text', placeholder: 'e.g. Calculator' },
  { name: 'estimated_time', label: 'Estimated time', type: 'text', placeholder: '2 min' },
  { name: 'outcome', label: 'Outcome', type: 'text', placeholder: 'What the user gets' },
  { name: 'featured', label: 'Featured', type: 'checkbox' },
  {
    name: 'category_slugs',
    label: 'Category slugs (JSON array)',
    type: 'json',
    rows: 3,
    helpText: 'Array of category slugs, e.g. ["mortgages","credit-cards"]',
  },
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
];

interface ToolEditFormProps {
  slug: string;
  tool: Record<string, unknown>;
  updateAction: (slug: string, data: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
  deleteAction: (slug: string) => Promise<{ ok: boolean }>;
}

export function ToolEditForm({ slug, tool, updateAction, deleteAction }: ToolEditFormProps) {
  return (
    <CmsForm
      title={`Edit: ${tool.name}`}
      backHref="/dashboard/tools"
      fields={fields}
      initialValues={tool}
      onSubmit={(values) => updateAction(slug, values)}
      onDelete={() => deleteAction(slug)}
    />
  );
}
