import { Card, CardContent } from '@/components/ui/card';
import { getIcon } from '@/lib/utils/icons';
import type { TrustPoint } from '@/types/site-content';

export function TrustBar({ points }: { points: TrustPoint[] }) {
  return (
    <section className="container-page mt-8">
      <div className="grid gap-4 md:grid-cols-3">
        {points.map((point) => {
          const Icon = getIcon(point.icon);
          return (
            <Card key={point.title} className="rounded-[1.5rem]">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{point.description}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
