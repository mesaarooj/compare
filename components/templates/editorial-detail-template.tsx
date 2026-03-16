import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CTASection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { RichText } from '@/components/shared/rich-text';
import { GuideCard } from '@/components/cards/guide-card';
import { NewsCard } from '@/components/cards/news-card';
import { ReportCard } from '@/components/cards/report-card';
import { formatDate } from '@/lib/utils/format';
import type { EditorialBase, Guide, NewsArticle, Report } from '@/types/editorial';

function renderRelatedCard(item: Guide | NewsArticle | Report) {
  if (item.type === 'guide') {
    return <GuideCard guide={item} />;
  }

  if (item.type === 'news') {
    return <NewsCard article={item} />;
  }

  return <ReportCard report={item} />;
}

export function EditorialDetailTemplate({
  item,
  related,
}: {
  item: Guide | NewsArticle | Report;
  related: Array<Guide | NewsArticle | Report>;
}) {
  return (
    <>
      <section className="container-page pt-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            {
              label: item.type === 'guide' ? 'Guides' : item.type === 'news' ? 'News' : 'Reports',
              href: item.type === 'guide' ? '/guides' : item.type === 'news' ? '/news' : '/reports',
            },
            { label: item.title },
          ]}
        />
      </section>

      <PageHero label={item.coverLabel} title={item.title} description={item.excerpt} />

      <section className="container-page pt-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <article className="surface rounded-[1.75rem] px-6 py-8 sm:px-8">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 pb-6">
              <Badge variant="outline" className="capitalize">
                {item.type}
              </Badge>
              <Badge variant="neutral">{item.readTime}</Badge>
              <Badge variant="neutral">{formatDate(item.publishedAt)}</Badge>
              <Badge variant="outline">{item.author}</Badge>
            </div>
            {'keyFindings' in item ? (
              <div className="mt-8 rounded-[1.5rem] bg-blue-50 p-6">
                <h2 className="text-lg font-semibold text-blue-950">Key findings</h2>
                <ul className="mt-4 space-y-3 text-sm text-blue-900">
                  {item.keyFindings.map((finding) => (
                    <li key={finding} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="mt-8">
              <RichText sections={item.content} />
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            <Card className="rounded-[1.75rem]">
              <CardContent className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Categories
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.categorySlugs.map((category) => (
                    <Badge key={category} variant="outline">
                      {category.replace(/-/g, ' ')}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[1.75rem]">
              <CardContent className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Tags
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[1.75rem] bg-slate-950 text-white">
              <CardContent className="p-6">
                <p className="text-sm font-semibold">Need comparison context?</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Pair editorial content with category pages and tool cards for a richer research journey.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="container-page section-space">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Continue reading</span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">
              Related {item.type === 'guide' ? 'guides' : item.type === 'news' ? 'updates' : 'reports'}
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {related.map((relatedItem) => (
              <div key={relatedItem.id}>{renderRelatedCard(relatedItem)}</div>
            ))}
          </div>
        </section>
      ) : null}

      <CTASection
        title="Want to explore the bigger comparison journey?"
        description="Use the category hubs, awards pages, and protected dashboard to see how this content model scales into a full platform."
        primaryAction={{ label: 'Browse categories', href: '/home-loans' }}
        secondaryAction={{ label: 'Open reports', href: '/reports' }}
      />
    </>
  );
}
