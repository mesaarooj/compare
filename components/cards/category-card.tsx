import Link from 'next/link';

import { ChevronRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getIcon } from '@/lib/utils/icons';
import type { Category } from '@/types/category';

export function CategoryCard({ category }: { category: Category }) {
  const Icon = getIcon(category.icon);

  return (
    <Card className="group h-full overflow-hidden rounded-[1.75rem] transition duration-200 hover:-translate-y-1">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <Icon className="h-6 w-6" />
          </div>
          <Badge variant="outline">{category.group}</Badge>
        </div>
        <div className="mt-5">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">{category.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{category.tagline}</p>
        </div>
        <div className="mt-5 grid gap-2 text-sm text-slate-600">
          {category.highlights.slice(0, 2).map((highlight) => (
            <div key={highlight} className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Featured lenders
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{category.stats[0]?.value ?? '—'}</p>
          </div>
          <Link href={category.path} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
            Explore
            <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
