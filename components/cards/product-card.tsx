import Link from 'next/link';

import { ArrowRight, Star } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatDate, formatScore } from '@/lib/utils/format';
import type { Product } from '@/types/product';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="h-full overflow-hidden rounded-[1.75rem]">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">{product.provider}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
              {product.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{product.summary}</p>
          </div>
          <div className="rounded-2xl bg-slate-950 px-3 py-2 text-right text-white">
            <div className="flex items-center justify-end gap-1 text-xs uppercase tracking-[0.16em] text-slate-300">
              <Star className="h-3.5 w-3.5 fill-current" /> Score
            </div>
            <p className="mt-1 text-lg font-bold">{formatScore(product.score)}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-[1.5rem] bg-slate-50 p-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {product.heroMetric.label}
            </p>
            <p className="mt-2 text-lg font-bold text-slate-950">{product.heroMetric.value}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {product.secondaryMetric.label}
            </p>
            <p className="mt-2 text-lg font-bold text-slate-950">{product.secondaryMetric.value}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {product.featured ? <Badge>Featured</Badge> : null}
          {product.awardBadge ? <Badge variant="success">{product.awardBadge}</Badge> : null}
          {product.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <ul className="mt-5 space-y-3 text-sm text-slate-600">
          {product.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-slate-200 pt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              Updated {formatDate(product.updatedAt)}
            </p>
            <Link href={`/${product.categorySlug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              {product.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
