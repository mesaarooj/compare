import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';

export default function NotFound() {
  return (
    <main className="container-page section-space">
      <Card className="rounded-[2rem]">
        <CardContent className="px-6 py-14 text-center sm:px-10">
          <span className="eyebrow">404</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 lg:text-5xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Try the main comparison hubs, guides, or dashboard demo. The route tree is designed to be expandable, so some destinations are intentionally reserved for later API-backed features.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className={cn(buttonVariants({ size: 'lg' }))}>
              Go home
            </Link>
            <Link href="/guides" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
              Browse guides
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
