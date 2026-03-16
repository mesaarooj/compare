import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { Award } from '@/types/award';

export function AwardCard({ award }: { award: Award }) {
  return (
    <Card className="h-full rounded-[1.75rem]">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge>{award.badgeLabel}</Badge>
          <p className="text-sm font-semibold text-slate-500">{award.year}</p>
        </div>
        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">{award.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{award.description}</p>
        <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Highlight categories
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {award.categories.map((category) => (
              <Badge key={category} variant="outline">
                {category}
              </Badge>
            ))}
          </div>
        </div>
        <div className="mt-6 space-y-3">
          {award.winners.slice(0, 3).map((winner) => (
            <div key={winner.category} className="rounded-2xl border border-slate-200 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {winner.category}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-950">{winner.winner}</p>
              <p className="mt-1 text-sm text-slate-600">{winner.reason}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
