import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

interface PageHeroProps {
  label?: string;
  title: string;
  description: string;
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  align?: 'left' | 'center';
}

export function PageHero({
  label,
  title,
  description,
  primaryAction,
  secondaryAction,
  align = 'left',
}: PageHeroProps) {
  const centered = align === 'center';

  return (
    <section className="container-page pt-8">
      <div className="hero-grid px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className={cn('max-w-4xl', centered && 'mx-auto text-center')}>
          {label ? <span className="eyebrow">{label}</span> : null}
          <h1 className="heading-lg mt-5 text-slate-950">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
          {primaryAction || secondaryAction ? (
            <div className={cn('mt-7 flex flex-wrap gap-3', centered && 'justify-center')}>
              {primaryAction ? (
                <Link href={primaryAction.href} className={cn(buttonVariants({ size: 'lg' }))}>
                  {primaryAction.label}
                </Link>
              ) : null}
              {secondaryAction ? (
                <Link
                  href={secondaryAction.href}
                  className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
                >
                  {secondaryAction.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
