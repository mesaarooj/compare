import type { Metadata } from 'next';

import { AwardHighlightSection } from '@/components/sections/award-highlight-section';
import { CategoryGridSection } from '@/components/sections/category-grid-section';
import { CTASection } from '@/components/sections/cta-section';
import { EditorialHubSection } from '@/components/sections/editorial-hub-section';
import { FeaturedProductsSection } from '@/components/sections/featured-products-section';
import { HeroSection } from '@/components/sections/hero-section';
import { TrustBar } from '@/components/sections/trust-bar';
import { contentService } from '@/lib/services/content.service';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Finance comparison homepage',
    description:
      'Compare loans, savings, cards, insurance, utilities, and business products in a scalable Next.js finance platform.',
  },
  '/',
);

export default async function HomePage() {
  const { content, categories, featuredProducts, awards, guides, news, reports, tools } =
    await contentService.getHomePageData();

  return (
    <>
      <HeroSection hero={content.hero} stats={content.stats} />
      <TrustBar points={content.trustPoints} />
      <CategoryGridSection
        title={content.sections.categoriesTitle}
        description={content.sections.categoriesDescription}
        categories={categories}
      />
      <FeaturedProductsSection
        title={content.sections.featuredTitle}
        description={content.sections.featuredDescription}
        products={featuredProducts}
      />
      <AwardHighlightSection
        title={content.sections.awardsTitle}
        description={content.sections.awardsDescription}
        awards={awards}
      />
      <EditorialHubSection
        title={content.sections.editorialTitle}
        description={content.sections.editorialDescription}
        guides={guides}
        news={news}
        reports={reports}
        tools={tools}
      />
      <CTASection
        title={content.cta.title}
        description={content.cta.description}
        primaryAction={content.cta.primaryAction}
        secondaryAction={content.cta.secondaryAction}
      />
    </>
  );
}
