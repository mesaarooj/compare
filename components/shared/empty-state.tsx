import Link from 'next/link';

import { SearchX } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    href: string;
  };
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Card className="rounded-[1.75rem]">
      <CardContent className="flex flex-col items-center px-6 py-12 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-600">
          <SearchX className="h-6 w-6" />
        </div>
        <CardTitle className="mt-5 text-2xl">{title}</CardTitle>
        <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">{description}</p>
        {action ? (
          <Link href={action.href} className={cn(buttonVariants({ variant: 'outline' }), 'mt-6')}>
            {action.label}
          </Link>
        ) : null}
      </CardContent>
    </Card>
  );
}
