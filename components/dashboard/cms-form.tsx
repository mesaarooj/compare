'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

import { ArrowLeft } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils/cn';

export interface CmsFieldDef {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'json' | 'select' | 'number' | 'checkbox';
  placeholder?: string;
  options?: { label: string; value: string }[];
  required?: boolean;
  rows?: number;
  helpText?: string;
}

interface CmsFormProps {
  title: string;
  description?: string;
  backHref: string;
  fields: CmsFieldDef[];
  initialValues: Record<string, unknown>;
  onSubmit: (values: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
  onDelete?: () => Promise<{ ok: boolean }>;
  submitLabel?: string;
}

export function CmsForm({
  title,
  description,
  backHref,
  fields,
  initialValues,
  onSubmit,
  onDelete,
  submitLabel = 'Save',
}: CmsFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, unknown>>(initialValues);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isPending, startTransition] = useTransition();
  const [isDeleting, startDelete] = useTransition();

  function handleChange(name: string, value: unknown) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const processed = { ...values };
    for (const field of fields) {
      if (field.type === 'json' && typeof processed[field.name] === 'string') {
        try {
          processed[field.name] = JSON.parse(processed[field.name] as string);
        } catch {
          setError(`Invalid JSON in "${field.label}"`);
          return;
        }
      }
      if (field.type === 'number' && processed[field.name] != null) {
        processed[field.name] = Number(processed[field.name]);
      }
    }

    startTransition(async () => {
      const result = await onSubmit(processed);
      if (result.ok) {
        setSuccess('Saved successfully.');
        router.push(backHref);
        router.refresh();
      } else {
        setError(result.error ?? 'Failed to save.');
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href={backHref} className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}>
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">{title}</h1>
          {description && <p className="mt-1 text-sm text-slate-600">{description}</p>}
        </div>
      </div>

      <Card className="rounded-[1.75rem]">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {fields.map((field) => (
              <div key={field.name}>
                <Label htmlFor={field.name}>{field.label}</Label>
                {field.helpText && (
                  <p className="mb-2 text-xs text-slate-500">{field.helpText}</p>
                )}
                {field.type === 'text' && (
                  <Input
                    id={field.name}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                  />
                )}
                {field.type === 'number' && (
                  <Input
                    id={field.name}
                    type="number"
                    step="any"
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                  />
                )}
                {field.type === 'textarea' && (
                  <Textarea
                    id={field.name}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    rows={field.rows ?? 4}
                    required={field.required}
                  />
                )}
                {field.type === 'json' && (
                  <Textarea
                    id={field.name}
                    value={
                      typeof values[field.name] === 'string'
                        ? (values[field.name] as string)
                        : JSON.stringify(values[field.name] ?? {}, null, 2)
                    }
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="font-mono text-xs"
                    rows={field.rows ?? 12}
                  />
                )}
                {field.type === 'select' && (
                  <Select
                    id={field.name}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    required={field.required}
                  >
                    <option value="">Select...</option>
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </Select>
                )}
                {field.type === 'checkbox' && (
                  <label className="flex items-center gap-3 mt-1">
                    <input
                      type="checkbox"
                      checked={Boolean(values[field.name])}
                      onChange={(e) => handleChange(field.name, e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className="text-sm text-slate-700">{field.placeholder ?? 'Enabled'}</span>
                  </label>
                )}
              </div>
            ))}

            {error && (
              <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
            )}
            {success && (
              <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Saving...' : submitLabel}
              </Button>
              <Link href={backHref} className={buttonVariants({ variant: 'outline' })}>
                Cancel
              </Link>
              {onDelete && (
                <Button
                  type="button"
                  variant="destructive"
                  className="ml-auto"
                  disabled={isDeleting}
                  onClick={() =>
                    startDelete(async () => {
                      const result = await onDelete();
                      if (result.ok) {
                        router.push(backHref);
                        router.refresh();
                      } else {
                        setError('Failed to delete.');
                      }
                    })
                  }
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
