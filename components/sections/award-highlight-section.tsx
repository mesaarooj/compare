import { AwardCard } from '@/components/cards/award-card';
import { SectionHeading } from '@/components/shared/section-heading';
import type { Award } from '@/types/award';

export function AwardHighlightSection({
  title,
  description,
  awards,
}: {
  title: string;
  description: string;
  awards: Award[];
}) {
  return (
    <section className="container-page pb-20">
      <SectionHeading
        label="Awards"
        title={title}
        description={description}
        action={{ label: 'Browse all awards', href: '/awards' }}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {awards.map((award) => (
          <AwardCard key={award.id} award={award} />
        ))}
      </div>
    </section>
  );
}
