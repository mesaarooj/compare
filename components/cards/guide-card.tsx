import Link from 'next/link';

import { ArrowUpRight, BookOpen } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatDate } from '@/lib/utils/format';
import type { Guide } from '@/types/editorial';

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Card className="h-full rounded-[1.75rem]">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="outline">{guide.coverLabel}</Badge>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <BookOpen className="h-4 w-4" />
            {guide.readTime}
          </div>
        </div>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">{guide.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{guide.excerpt}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {guide.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="neutral">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="mt-auto border-t border-slate-200 pt-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              {guide.author} · {formatDate(guide.publishedAt)}
            </p>
            <Link href={`/guides/${guide.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              Read guide
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
