import { toolsRepository } from '@/lib/repositories/tools.repository';
import { matchesSearch, paginateItems, uniqueSorted } from '@/lib/utils/filters';
import type { ToolFilters } from '@/types/tool';

export const toolService = {
  async listTools(filters: ToolFilters) {
    const items = await toolsRepository.getAll();
    const filtered = items
      .filter((item) =>
        matchesSearch(
          [item.title, item.description, item.outcome, ...item.categorySlugs],
          filters.search,
        ),
      )
      .filter((item) =>
        filters.category ? item.categorySlugs.includes(filters.category) : true,
      )
      .filter((item) => (filters.featuredOnly ? item.featured : true));

    return paginateItems(filtered, filters.page ?? 1, filters.pageSize ?? 9);
  },

  async getCategoryOptions() {
    const items = await toolsRepository.getAll();
    return uniqueSorted(items.flatMap((item) => item.categorySlugs));
  },

  async getFeaturedTools(limit = 4) {
    const items = await toolsRepository.getAll();
    return items.filter((item) => item.featured).slice(0, limit);
  },
};
