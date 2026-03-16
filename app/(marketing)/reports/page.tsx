import type { Metadata } from 'next';

import { ReportCard } from '@/components/cards/report-card';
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
    title: 'Reports and insights',
    description: 'Browse research-style reports and deeper market analysis across comparison categories.',
  },
  '/reports',
);

export default async function ReportsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const search = getFirstParam(params.search);
  const category = getFirstParam(params.category);
  const featuredOnly = getBooleanParam(params.featured);
  const page = getPageParam(params.page);

  const [content, reports, categories] = await Promise.all([
    contentService.getListingPageContent('reports'),
    editorialService.listReports({ search, category, featuredOnly, page, pageSize: 9 }),
    categoryService.getAllCategories(),
  ]);

  return (
    <>
      <PageHero
        label={content.label}
        title={content.title}
        description={content.description}
        primaryAction={{ label: 'Browse awards', href: '/awards' }}
        secondaryAction={{ label: 'View guides', href: '/guides' }}
      />
      <section className="container-page section-space">
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <FilterSidebar
            action="/reports"
            searchPlaceholder="Search reports by topic, category, or tag"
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
            title="Report filters"
          />
          <div>
            <SectionHeading
              label="Insights"
              title={`${reports.totalItems} reports available`}
              description="Reports add depth to the platform and demonstrate how long-form insight content can live next to shortlists and comparison tools."
            />
            {reports.items.length ? (
              <>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {reports.items.map((report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
                <Pagination
                  basePath="/reports"
                  page={reports.page}
                  totalPages={reports.totalPages}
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
                action={{ label: 'Reset filters', href: '/reports' }}
              />
            )}
          </div>
        </div>
      </section>
      <CTASection
        title="Want live data feeds behind these reports later?"
        description="Swap the repository data source to API mode and keep the page components exactly where they are."
        primaryAction={{ label: 'Read architecture notes', href: '/about' }}
        secondaryAction={{ label: 'Open dashboard', href: '/dashboard' }}
      />
    </>
  );
}
