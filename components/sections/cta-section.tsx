import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import type { ActionLink } from '@/types/common';

export function CTASection({
  title,
  description,
  primaryAction,
  secondaryAction,
}: {
  title: string;
  description: string;
  primaryAction: ActionLink;
  secondaryAction?: ActionLink;
}) {
  return (
    <section className="container-page pb-20">
      <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white sm:px-8 lg:px-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
          <div>
            <span className="eyebrow border-white/15 bg-white/10 text-white">Next step</span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight lg:text-4xl">{title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href={primaryAction.href} className={cn(buttonVariants({ size: 'lg' }), 'bg-white text-slate-950 hover:bg-slate-100')}>
              {primaryAction.label}
            </Link>
            {secondaryAction ? (
              <Link
                href={secondaryAction.href}
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'border-white/20 bg-white/10 text-white hover:bg-white/20')}
              >
                {secondaryAction.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
