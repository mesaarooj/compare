export interface Tool {
  id: string;
  slug: string;
  title: string;
  path: string;
  description: string;
  categorySlugs: string[];
  featured: boolean;
  icon: string;
  estimatedTime: string;
  outcome: string;
}

export interface ToolFilters {
  search?: string;
  category?: string;
  featuredOnly?: boolean;
  page?: number;
  pageSize?: number;
}
