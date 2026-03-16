import type { Metadata } from 'next';

import { AwardCard } from '@/components/cards/award-card';
import { CTASection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { Card, CardContent } from '@/components/ui/card';
import { awardService } from '@/lib/services/award.service';
import { contentService } from '@/lib/services/content.service';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Awards and recognition',
    description: 'Browse award showcases, winners, and methodology blocks across comparison categories.',
  },
  '/awards',
);

export default async function AwardsPage() {
  const [content, awards] = await Promise.all([
    contentService.getListingPageContent('awards'),
    awardService.getAwards(),
  ]);

  return (
    <>
      <PageHero
        align="center"
        label={content.label}
        title={content.title}
        description={content.description}
        primaryAction={{ label: 'Browse home loans', href: '/home-loans' }}
        secondaryAction={{ label: 'Read reports', href: '/reports' }}
      />
      <section className="container-page section-space">
        <div className="grid gap-5 lg:grid-cols-2">
          {awards.map((award) => (
            <AwardCard key={award.id} award={award} />
          ))}
        </div>
      </section>
      <section className="container-page pb-20">
        <div className="grid gap-5 lg:grid-cols-2">
          {awards.map((award) => (
            <Card key={`${award.id}-methodology`} className="rounded-[1.75rem]">
              <CardContent className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {award.title} methodology
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                  {award.methodology.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <CTASection
        title="Use awards as a second merchandising layer"
        description="Awards pages are structured to support future campaign pages, filters, partner modules, and API-fed winner lists."
        primaryAction={{ label: 'Open dashboard', href: '/dashboard' }}
        secondaryAction={{ label: 'Browse guides', href: '/guides' }}
      />
    </>
  );
}
