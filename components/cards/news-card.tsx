import Link from 'next/link';

import { ArrowUpRight, Newspaper } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatDate } from '@/lib/utils/format';
import type { NewsArticle } from '@/types/editorial';

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <Card className="h-full rounded-[1.75rem]">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="outline">{article.coverLabel}</Badge>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Newspaper className="h-4 w-4" />
            {article.readTime}
          </div>
        </div>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">
          {article.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{article.excerpt}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {article.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="neutral">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="mt-auto border-t border-slate-200 pt-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              {article.author} · {formatDate(article.publishedAt)}
            </p>
            <Link href={`/news/${article.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              Read update
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
