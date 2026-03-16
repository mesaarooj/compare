import { GuideCard } from '@/components/cards/guide-card';
import { NewsCard } from '@/components/cards/news-card';
import { ProductCard } from '@/components/cards/product-card';
import { ToolCard } from '@/components/cards/tool-card';
import { CTASection } from '@/components/sections/cta-section';
import { FAQSection } from '@/components/sections/faq-section';
import { PageHero } from '@/components/sections/page-hero';
import { StatsStrip } from '@/components/sections/stats-strip';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { ComparisonTable } from '@/components/shared/comparison-table';
import { EmptyState } from '@/components/shared/empty-state';
import { FilterSidebar } from '@/components/shared/filter-sidebar';
import { Pagination } from '@/components/shared/pagination';
import { SectionHeading } from '@/components/shared/section-heading';
import type { Category } from '@/types/category';
import type { PaginatedResult } from '@/types/common';
import type { Guide, NewsArticle } from '@/types/editorial';
import type { Product } from '@/types/product';
import type { Tool } from '@/types/tool';

interface CategoryPageTemplateProps {
  category: Category;
  products: PaginatedResult<Product>;
  providerOptions: string[];
  featuredProducts: Product[];
  guides: Guide[];
  news: NewsArticle[];
  tools: Tool[];
  filters: {
    search?: string;
    provider?: string;
    featured?: string;
  };
  basePath: string;
}

export function CategoryPageTemplate({
  category,
  products,
  providerOptions,
  featuredProducts,
  guides,
  news,
  tools,
  filters,
  basePath,
}: CategoryPageTemplateProps) {
  return (
    <>
      <section className="container-page pt-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Categories', href: '/category' },
            { label: category.title },
          ]}
        />
      </section>

      <PageHero
        label={category.group}
        title={category.heroTitle}
        description={category.heroDescription}
        primaryAction={{ label: 'Browse products', href: '#products' }}
        secondaryAction={{ label: 'Open guides', href: '/guides' }}
      />

      <StatsStrip stats={category.stats} />

      {featuredProducts.length ? (
        <section className="container-page pt-12">
          <SectionHeading
            label="Editor shortlist"
            title={`Featured ${category.shortTitle.toLowerCase()} picks`}
            description={category.description}
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}

      {products.items.length ? (
        <section className="container-page pt-12">
          <ComparisonTable products={products.items.slice(0, 4)} title={`${category.title} at a glance`} />
        </section>
      ) : null}

      <section id="products" className="container-page section-space">
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <FilterSidebar
            action={basePath}
            searchPlaceholder={`Search ${category.shortTitle.toLowerCase()} by provider, feature, or type`}
            values={{
              search: filters.search,
              provider: filters.provider,
              featured: filters.featured,
            }}
            groups={[
              {
                name: 'provider',
                label: 'Provider',
                placeholder: 'All providers',
                options: providerOptions.map((provider) => ({ label: provider, value: provider })),
              },
            ]}
            showFeaturedToggle
            title="Product filters"
          />

          <div>
            <SectionHeading
              label="Compare"
              title={`${products.totalItems} ${category.shortTitle.toLowerCase()} in the demo directory`}
              description="This grid is powered by the JSON-first repository/service layer and can later be replaced with REST API responses."
            />
            {products.items.length ? (
              <>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2">
                  {products.items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <Pagination
                  basePath={basePath}
                  page={products.page}
                  totalPages={products.totalPages}
                  query={{
                    search: filters.search,
                    provider: filters.provider,
                    featured: filters.featured,
                  }}
                />
              </>
            ) : (
              <EmptyState
                title={`No ${category.shortTitle.toLowerCase()} matched those filters.`}
                description="Try a broader provider filter or clear the featured toggle to reveal more products."
                action={{ label: 'Reset filters', href: basePath }}
              />
            )}
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="grid gap-10 xl:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading
              label="Guides"
              title={`Learn before you choose ${category.shortTitle.toLowerCase()}`}
              description="Editorial explainers and category-specific news help the comparison experience feel more complete and trustworthy."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {guides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {news.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              label="Tools"
              title="Useful planning tools"
              description="Tool cards share the same design system as comparison and editorial cards."
            />
            <div className="grid gap-5">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection title={`${category.title} FAQs`} items={category.faqs} />

      <CTASection
        title={`Ready to take the next step on ${category.shortTitle.toLowerCase()}?`}
        description="Shortlist products, review the guides, and keep the architecture ready for API-based personalization and data freshness later."
        primaryAction={{ label: 'Browse guides', href: '/guides' }}
        secondaryAction={{ label: 'Open dashboard', href: '/dashboard' }}
      />
    </>
  );
}
