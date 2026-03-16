import Link from 'next/link';

import { ArrowRight, Sparkles } from 'lucide-react';

import { SearchBar } from '@/components/shared/search-bar';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import type { HomeContent } from '@/types/site-content';

function renderTitle(title: string) {
  const [before, after] = title.split('smarter');

  if (!after) {
    return title;
  }

  return (
    <>
      {before}
      <span className="text-gradient">smarter</span>
      {after}
    </>
  );
}

export function HeroSection({ hero, stats }: { hero: HomeContent['hero']; stats: HomeContent['stats'] }) {
  return (
    <section className="container-page pt-8 md:pt-10">
      <div className="hero-grid px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.95fr] lg:items-end">
          <div>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              {hero.label}
            </span>
            <h1 className="heading-xl mt-6 max-w-4xl text-slate-950">{renderTitle(hero.title)}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{hero.description}</p>
            <div className="mt-8 max-w-2xl">
              <SearchBar action="/guides" placeholder={hero.searchPlaceholder} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={hero.primaryAction.href} className={cn(buttonVariants({ size: 'lg' }))}>
                {hero.primaryAction.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={hero.secondaryAction.href} className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
                {hero.secondaryAction.label}
              </Link>
            </div>
          </div>

          <div className="surface rounded-[1.75rem] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Platform snapshot
            </p>
            <div className="mt-5 grid gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-[1.5rem] bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-[1.5rem] bg-blue-50 p-5">
              <p className="text-sm font-semibold text-blue-900">Built for scale</p>
              <p className="mt-2 text-sm leading-6 text-blue-800">
                JSON-driven content today, repository-backed REST integration tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
