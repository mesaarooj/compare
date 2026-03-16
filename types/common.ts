export interface SeoMeta {
  title: string;
  description: string;
  keywords?: string[];
}

export interface StatItem {
  label: string;
  value: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ActionLink {
  label: string;
  href: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
