import { ProductCard } from '@/components/cards/product-card';
import { SectionHeading } from '@/components/shared/section-heading';
import type { Product } from '@/types/product';

export function FeaturedProductsSection({
  title,
  description,
  products,
}: {
  title: string;
  description: string;
  products: Product[];
}) {
  return (
    <section className="container-page pb-20">
      <SectionHeading
        label="Shortlists"
        title={title}
        description={description}
        action={{ label: 'Open home loans', href: '/home-loans' }}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
