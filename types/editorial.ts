import type { ContentSection, SeoMeta } from '@/types/common';

export interface EditorialBase {
  id: string;
  slug: string;
  type: 'guide' | 'news' | 'report';
  title: string;
  excerpt: string;
  categorySlugs: string[];
  tags: string[];
  author: string;
  publishedAt: string;
  readTime: string;
  featured: boolean;
  coverLabel: string;
  content: ContentSection[];
  seo: SeoMeta;
}

export interface Guide extends EditorialBase {
  type: 'guide';
}

export interface NewsArticle extends EditorialBase {
  type: 'news';
}

export interface Report extends EditorialBase {
  type: 'report';
  reportType: string;
  keyFindings: string[];
}

export interface EditorialFilters {
  search?: string;
  category?: string;
  featuredOnly?: boolean;
  page?: number;
  pageSize?: number;
}
