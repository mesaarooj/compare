import type { LabelHTMLAttributes } from 'react';

import { cn } from '@/lib/utils/cn';

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn('mb-2 inline-block text-sm font-medium text-slate-800', className)}
      {...props}
    />
  );
}
