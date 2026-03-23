import Link from 'next/link';

import { Pencil, Plus, Trash2 } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableWrapper,
} from '@/components/ui/table';
import { cn } from '@/lib/utils/cn';

import { DeleteButton } from './confirm-delete';

export interface CmsColumn<T> {
  label: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

interface CmsDataTableProps<T extends Record<string, unknown>> {
  title: string;
  description?: string;
  columns: CmsColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  editHref: (row: T) => string;
  deleteAction?: (slug: string) => Promise<{ ok: boolean }>;
  deleteSlug?: (row: T) => string;
  addHref?: string;
  addLabel?: string;
  publishStateKey?: keyof T;
}

const stateVariant: Record<string, 'default' | 'success' | 'neutral' | 'warning'> = {
  published: 'success',
  draft: 'neutral',
  review: 'warning',
  archived: 'neutral',
};

export function CmsDataTable<T extends Record<string, unknown>>({
  title,
  description,
  columns,
  rows,
  getRowKey,
  editHref,
  deleteAction,
  deleteSlug,
  addHref,
  addLabel = 'Add new',
  publishStateKey,
}: CmsDataTableProps<T>) {
  return (
    <section className="surface rounded-[1.75rem] p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h2>
          {description && <p className="mt-2 text-sm text-slate-600">{description}</p>}
        </div>
        {addHref && (
          <Link href={addHref} className={cn(buttonVariants({ size: 'sm' }), 'gap-2')}>
            <Plus className="h-4 w-4" />
            {addLabel}
          </Link>
        )}
      </div>
      <TableWrapper>
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead key={String(col.label)} className={col.className}>
                  {col.label}
                </TableHead>
              ))}
              {publishStateKey && <TableHead>Status</TableHead>}
              <TableHead className="w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={getRowKey(row)}>
                {columns.map((col) => {
                  const value =
                    typeof col.accessor === 'function'
                      ? col.accessor(row)
                      : (row[col.accessor] as React.ReactNode);
                  return (
                    <TableCell key={String(col.label)} className={col.className}>
                      {value}
                    </TableCell>
                  );
                })}
                {publishStateKey && (
                  <TableCell>
                    <Badge variant={stateVariant[String(row[publishStateKey])] ?? 'neutral'}>
                      {String(row[publishStateKey])}
                    </Badge>
                  </TableCell>
                )}
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Link
                      href={editHref(row)}
                      className="rounded-xl p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-700"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    {deleteAction && deleteSlug && (
                      <DeleteButton
                        slug={deleteSlug(row)}
                        deleteAction={deleteAction}
                      />
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (publishStateKey ? 2 : 1)}
                  className="py-12 text-center text-slate-500"
                >
                  No items found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableWrapper>
    </section>
  );
}
