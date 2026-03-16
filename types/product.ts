export interface ProductMetric {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  categorySlug: string;
  provider: string;
  slug: string;
  name: string;
  type: string;
  summary: string;
  heroMetric: ProductMetric;
  secondaryMetric: ProductMetric;
  score: number;
  featured: boolean;
  awardBadge?: string;
  comparisonPoints: ProductMetric[];
  features: string[];
  tags: string[];
  ctaLabel: string;
  updatedAt: string;
}

export interface ProductFilters {
  categorySlug?: string;
  search?: string;
  provider?: string;
  featuredOnly?: boolean;
  minScore?: number;
  page?: number;
  pageSize?: number;
}
