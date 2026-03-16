import type { Metadata } from 'next';

import { CTASection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { StatsStrip } from '@/components/sections/stats-strip';
import { Card, CardContent } from '@/components/ui/card';
import { contentService } from '@/lib/services/content.service';
import { getIcon } from '@/lib/utils/icons';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'About the platform',
    description: 'Learn how the finance comparison codebase is structured for maintainability and future API migration.',
  },
  '/about',
);

export default async function AboutPage() {
  const { content } = await contentService.getAboutPageData();

  return (
    <>
      <PageHero
        label={content.label}
        title={content.title}
        description={content.description}
        primaryAction={content.cta.primaryAction}
        secondaryAction={content.cta.secondaryAction}
      />
      <StatsStrip stats={content.stats} />
      <section className="container-page section-space">
        <div className="mb-8 max-w-2xl">
          <span className="eyebrow">Principles</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 lg:text-4xl">
            The project is built for long-term maintainability
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {content.principles.map((principle) => {
            const Icon = getIcon(principle.icon);
            return (
              <Card key={principle.title} className="rounded-[1.75rem]">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{principle.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      <section className="container-page pb-20">
        <div className="max-w-3xl">
          <span className="eyebrow">Roadmap</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 lg:text-4xl">
            Planned scaling stages
          </h2>
        </div>
        <div className="mt-8 space-y-4">
          {content.milestones.map((milestone) => (
            <Card key={milestone.year} className="rounded-[1.5rem]">
              <CardContent className="grid gap-5 p-6 md:grid-cols-[9rem_1fr] md:items-start">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                    {milestone.year}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{milestone.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <CTASection
        title={content.cta.title}
        description={content.cta.description}
        primaryAction={content.cta.primaryAction}
        secondaryAction={content.cta.secondaryAction}
      />
    </>
  );
}
