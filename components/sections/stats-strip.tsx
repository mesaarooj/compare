import type { StatItem } from '@/types/common';

export function StatsStrip({ stats }: { stats: StatItem[] }) {
  return (
    <section className="container-page mt-8">
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="surface rounded-[1.5rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {stat.label}
            </p>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{stat.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
