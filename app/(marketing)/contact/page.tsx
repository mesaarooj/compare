import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CTASection } from '@/components/sections/cta-section';
import { FAQSection } from '@/components/sections/faq-section';
import { PageHero } from '@/components/sections/page-hero';
import { contentService } from '@/lib/services/content.service';
import { getIcon } from '@/lib/utils/icons';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Contact and support',
    description: 'Contact the demo editorial and admin teams and review support FAQs.',
  },
  '/contact',
);

export default async function ContactPage() {
  const content = await contentService.getContactPageData();

  return (
    <>
      <PageHero
        label={content.label}
        title={content.title}
        description={content.description}
        primaryAction={content.cta.primaryAction}
        secondaryAction={content.cta.secondaryAction}
      />
      <section className="container-page section-space">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="space-y-5">
            {content.methods.map((method) => {
              const Icon = getIcon(method.icon);
              return (
                <Card key={method.title} className="rounded-[1.75rem]">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                        {method.title}
                      </h2>
                      <p className="mt-2 text-sm font-medium text-slate-900">{method.detail}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{method.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <Card className="rounded-[1.75rem]">
            <CardContent className="p-6 sm:p-8">
              <span className="eyebrow">Form scaffold</span>
              <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-950">
                Contact form UI
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This form is intentionally scaffolded only. Connect it to your CRM, helpdesk, or REST API later.
              </p>
              <form className="mt-8 space-y-5">
                <div>
                  <Label htmlFor="contact-name">Name</Label>
                  <Input id="contact-name" placeholder="Jordan Lee" />
                </div>
                <div>
                  <Label htmlFor="contact-email">Email</Label>
                  <Input id="contact-email" type="email" placeholder="you@example.com" />
                </div>
                <div>
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us what you want to change, integrate, or improve in the platform."
                  />
                </div>
                <Button type="button" size="lg" className="w-full">
                  Submit later via API
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
      <FAQSection title="Contact and support FAQs" items={content.faqs} />
      <CTASection
        title={content.cta.title}
        description={content.cta.description}
        primaryAction={content.cta.primaryAction}
        secondaryAction={content.cta.secondaryAction}
      />
    </>
  );
}
