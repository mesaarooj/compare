import type { Metadata } from 'next';

import { ToolCard } from '@/components/cards/tool-card';
import { CTASection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { EmptyState } from '@/components/shared/empty-state';
import { FilterSidebar } from '@/components/shared/filter-sidebar';
import { Pagination } from '@/components/shared/pagination';
import { SectionHeading } from '@/components/shared/section-heading';
import { categoryService } from '@/lib/services/category.service';
import { contentService } from '@/lib/services/content.service';
import { toolService } from '@/lib/services/tool.service';
import { getBooleanParam, getFirstParam, getPageParam, type SearchParams } from '@/lib/utils/params';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Tools and calculators',
    description:
      'Browse calculator and planning-tool scaffolds designed to scale into richer interactive finance tools later.',
  },
  '/tools',
);

export default async function ToolsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const search = getFirstParam(params.search);
  const category = getFirstParam(params.category);
  const featuredOnly = getBooleanParam(params.featured);
  const page = getPageParam(params.page);

  const [content, tools, categories] = await Promise.all([
    contentService.getListingPageContent('tools'),
    toolService.listTools({ search, category, featuredOnly, page, pageSize: 8 }),
    categoryService.getAllCategories(),
  ]);

  return (
    <>
      <PageHero
        label={content.label}
        title={content.title}
        description={content.description}
        primaryAction={{ label: 'Browse home loans', href: '/home-loans' }}
        secondaryAction={{ label: 'Open dashboard', href: '/dashboard' }}
      />
      <section className="container-page section-space">
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <FilterSidebar
            action="/tools"
            searchPlaceholder="Search tools by category, purpose, or outcome"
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
            title="Tool filters"
          />
          <div>
            <SectionHeading
              label="Directory"
              title={`${tools.totalItems} tool entries in the demo directory`}
              description="Each tool card is JSON-driven and ready for future interactive logic, API data, or user-specific calculations."
            />
            {tools.items.length ? (
              <>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2">
                  {tools.items.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
                <Pagination
                  basePath="/tools"
                  page={tools.page}
                  totalPages={tools.totalPages}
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
                action={{ label: 'Reset filters', href: '/tools' }}
              />
            )}
          </div>
        </div>
      </section>
      <CTASection
        title="Turn tool cards into full calculator experiences later"
        description="The page structure is already set up for future forms, charts, rate lookups, and user-specific saved scenarios."
        primaryAction={{ label: 'Browse guides', href: '/guides' }}
        secondaryAction={{ label: 'Read reports', href: '/reports' }}
      />
    </>
  );
}
