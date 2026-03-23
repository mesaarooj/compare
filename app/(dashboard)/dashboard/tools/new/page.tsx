'use client';

import { CmsForm, type CmsFieldDef } from '@/components/dashboard/cms-form';
import { createTool } from '@/lib/admin-api/actions';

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

const initialValues: Record<string, unknown> = {
  name: '',
  slug: '',
  path: '',
  description: '',
  icon: '',
  estimated_time: '',
  outcome: '',
  featured: false,
  category_slugs: [],
  publish_state: 'draft',
};

export default function NewToolPage() {
  return (
    <CmsForm
      title="New Tool"
      description="Create a new calculator tool."
      backHref="/dashboard/tools"
      fields={fields}
      initialValues={initialValues}
      onSubmit={createTool}
      submitLabel="Create"
    />
  );
}
