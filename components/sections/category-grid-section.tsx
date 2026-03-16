import { CategoryCard } from '@/components/cards/category-card';
import { SectionHeading } from '@/components/shared/section-heading';
import type { Category } from '@/types/category';

export function CategoryGridSection({
  title,
  description,
  categories,
}: {
  title: string;
  description: string;
  categories: Category[];
}) {
  return (
    <section className="container-page section-space">
      <SectionHeading
        label="Explore"
        title={title}
        description={description}
        action={{ label: 'View all categories', href: '/category' }}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
