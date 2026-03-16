import type { Metadata } from 'next';

import { NewsCard } from '@/components/cards/news-card';
import { CTASection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { EmptyState } from '@/components/shared/empty-state';
import { FilterSidebar } from '@/components/shared/filter-sidebar';
import { Pagination } from '@/components/shared/pagination';
import { SectionHeading } from '@/components/shared/section-heading';
import { categoryService } from '@/lib/services/category.service';
import { contentService } from '@/lib/services/content.service';
import { editorialService } from '@/lib/services/editorial.service';
import { getBooleanParam, getFirstParam, getPageParam, type SearchParams } from '@/lib/utils/params';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Finance news and updates',
    description: 'Browse category-led news and market updates across finance and household-bill topics.',
  },
  '/news',
);

export default async function NewsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const search = getFirstParam(params.search);
  const category = getFirstParam(params.category);
  const featuredOnly = getBooleanParam(params.featured);
  const page = getPageParam(params.page);

  const [content, news, categories] = await Promise.all([
    contentService.getListingPageContent('news'),
    editorialService.listNews({ search, category, featuredOnly, page, pageSize: 9 }),
    categoryService.getAllCategories(),
  ]);

  return (
    <>
      <PageHero
        label={content.label}
        title={content.title}
        description={content.description}
        primaryAction={{ label: 'Browse guides', href: '/guides' }}
        secondaryAction={{ label: 'Open category hubs', href: '/home-loans' }}
      />
      <section className="container-page section-space">
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <FilterSidebar
            action="/news"
            searchPlaceholder="Search news by topic, category, or tag"
            values={{
              search,
              category,
              featured: featuredOnly ? 'true' : undefined,
            }}
            groups={[
              {
                name: 'category',
                label: 'Category',
                placeholder: 'All categories',
                options: categories.map((item) => ({ label: item.title, value: item.slug })),
              },
            ]}
            showFeaturedToggle
            title="News filters"
          />
          <div>
            <SectionHeading
              label="Newsroom"
              title={`${news.totalItems} updates in the demo newsroom`}
              description="This page mirrors the role a newsroom plays on richer comparison sites: fresh context around categories, rates, fees, and switching value."
            />
            {news.items.length ? (
              <>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {news.items.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </div>
                <Pagination
                  basePath="/news"
                  page={news.page}
                  totalPages={news.totalPages}
                  query={{
                    search,
                    category,
                    featured: featuredOnly ? 'true' : undefined,
                  }}
                />
              </>
            ) : (
              <EmptyState
                title={content.emptyTitle}
                description={content.emptyDescription}
                action={{ label: 'Reset filters', href: '/news' }}
              />
            )}
          </div>
        </div>
      </section>
      <CTASection
        title="Want category pages and news to feel more connected?"
        description="Use shared tags, category slugs, and repository logic to build related-content modules across comparison hubs, alerts, and newsletters."
        primaryAction={{ label: 'Browse reports', href: '/reports' }}
        secondaryAction={{ label: 'Open dashboard', href: '/dashboard' }}
      />
    </>
  );
}
