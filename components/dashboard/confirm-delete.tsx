'use client';

import { useState, useTransition } from 'react';

import { Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function DeleteButton({
  slug,
  deleteAction,
}: {
  slug: string;
  deleteAction: (slug: string) => Promise<{ ok: boolean }>;
}) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <div className="flex items-center gap-1">
        <Button
          variant="destructive"
          size="sm"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await deleteAction(slug);
              setConfirming(false);
            })
          }
        >
          {isPending ? '...' : 'Delete'}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setConfirming(false)}
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
      title="Delete"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}
