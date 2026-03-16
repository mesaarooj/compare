import type { Metadata } from 'next';

import { CategoryCard } from '@/components/cards/category-card';
import { CTASection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { SectionHeading } from '@/components/shared/section-heading';
import { categoryService } from '@/lib/services/category.service';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Comparison categories',
    description: 'Browse all finance, household-bill, and business comparison categories in one place.',
  },
  '/category',
);

export default async function CategoryIndexPage() {
  const categories = await categoryService.getAllCategories();

  return (
    <>
      <PageHero
        label="Categories"
        title="All comparison hubs in one place"
        description="This category index complements the homepage by giving users a dedicated jump-off point into each comparison section."
        primaryAction={{ label: 'Start with home loans', href: '/home-loans' }}
        secondaryAction={{ label: 'Browse guides', href: '/guides' }}
      />
      <section className="container-page section-space">
        <SectionHeading
          label="Directory"
          title={`${categories.length} comparison categories available`}
          description="Each category route is driven by typed JSON content and can later be enriched with live API data, provider feeds, and personalized recommendations."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
      <CTASection
        title="Need a flexible foundation for more categories later?"
        description="Add new entries to categories.json now, then move the same structure into your CMS or REST backend when the platform grows."
        primaryAction={{ label: 'Open dashboard', href: '/dashboard' }}
        secondaryAction={{ label: 'View reports', href: '/reports' }}
      />
    </>
  );
}
