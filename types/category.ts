import type { FaqItem, SeoMeta, StatItem } from '@/types/common';

export interface Category {
  id: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  heroTitle: string;
  heroDescription: string;
  tagline: string;
  description: string;
  icon: string;
  group: string;
  highlights: string[];
  stats: StatItem[];
  featuredProductIds: string[];
  guideIds: string[];
  toolIds: string[];
  faqs: FaqItem[];
  seo: SeoMeta;
}
