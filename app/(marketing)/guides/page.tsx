import type { Metadata } from 'next';

import { GuideCard } from '@/components/cards/guide-card';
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
    title: 'Finance guides library',
    description: 'Browse expert guides covering finance categories, product trade-offs, and switching decisions.',
  },
  '/guides',
);

export default async function GuidesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const search = getFirstParam(params.search);
  const category = getFirstParam(params.category);
  const featuredOnly = getBooleanParam(params.featured);
  const page = getPageParam(params.page);

  const [content, guides, categories] = await Promise.all([
    contentService.getListingPageContent('guides'),
    editorialService.listGuides({ search, category, featuredOnly, page, pageSize: 9 }),
    categoryService.getAllCategories(),
  ]);

  return (
    <>
      <PageHero
        label={content.label}
        title={content.title}
        description={content.description}
        primaryAction={{ label: 'Explore categories', href: '/home-loans' }}
        secondaryAction={{ label: 'Read reports', href: '/reports' }}
      />
      <section className="container-page section-space">
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <FilterSidebar
            action="/guides"
            searchPlaceholder="Search guides by topic, category, or tag"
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
            title="Guide filters"
          />
          <div>
            <SectionHeading
              label="Guide library"
              title={`${guides.totalItems} guides available`}
              description="Guides are stored in local JSON and resolved through the editorial service, so the page is ready for future API-backed content."
            />
            {guides.items.length ? (
              <>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {guides.items.map((guide) => (
                    <GuideCard key={guide.id} guide={guide} />
                  ))}
                </div>
                <Pagination
                  basePath="/guides"
                  page={guides.page}
                  totalPages={guides.totalPages}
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
                action={{ label: 'Reset filters', href: '/guides' }}
              />
            )}
          </div>
        </div>
      </section>
      <CTASection
        title="Need more than static editorial pages later?"
        description="The same structure can support API-driven author pages, related-content algorithms, and category-specific content feeds without rebuilding the UI."
        primaryAction={{ label: 'Open dashboard', href: '/dashboard' }}
        secondaryAction={{ label: 'Read latest news', href: '/news' }}
      />
    </>
  );
}
