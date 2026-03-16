import { guidesRepository } from '@/lib/repositories/guides.repository';
import { newsRepository } from '@/lib/repositories/news.repository';
import { reportsRepository } from '@/lib/repositories/reports.repository';
import {
  matchesSearch,
  paginateItems,
  sharesAnyValue,
} from '@/lib/utils/filters';
import type {
  EditorialBase,
  EditorialFilters,
  Guide,
  NewsArticle,
  Report,
} from '@/types/editorial';

function filterEditorial<T extends EditorialBase>(
  items: T[],
  filters: EditorialFilters,
) {
  return items
    .filter((item) =>
      matchesSearch(
        [item.title, item.excerpt, ...item.categorySlugs, ...item.tags],
        filters.search,
      ),
    )
    .filter((item) =>
      filters.category ? item.categorySlugs.includes(filters.category) : true,
    )
    .filter((item) => (filters.featuredOnly ? item.featured : true))
    .sort(
      (left, right) =>
        new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime(),
    );
}

function getRelated<T extends EditorialBase>(currentItem: T, items: T[], limit = 3) {
  return items
    .filter((item) => item.slug !== currentItem.slug)
    .filter(
      (item) =>
        sharesAnyValue(item.categorySlugs, currentItem.categorySlugs) ||
        sharesAnyValue(item.tags, currentItem.tags),
    )
    .slice(0, limit);
}

export const editorialService = {
  async listGuides(filters: EditorialFilters) {
    const items = await guidesRepository.getAll();
    return paginateItems(
      filterEditorial(items, filters),
      filters.page ?? 1,
      filters.pageSize ?? 9,
    );
  },

  async listNews(filters: EditorialFilters) {
    const items = await newsRepository.getAll();
    return paginateItems(
      filterEditorial(items, filters),
      filters.page ?? 1,
      filters.pageSize ?? 9,
    );
  },

  async listReports(filters: EditorialFilters) {
    const items = await reportsRepository.getAll();
    return paginateItems(
      filterEditorial(items, filters),
      filters.page ?? 1,
      filters.pageSize ?? 9,
    );
  },

  getGuideBySlug(slug: string) {
    return guidesRepository.getBySlug(slug);
  },

  getNewsBySlug(slug: string) {
    return newsRepository.getBySlug(slug);
  },

  getReportBySlug(slug: string) {
    return reportsRepository.getBySlug(slug);
  },

  async getRelatedGuides(guide: Guide, limit = 3) {
    const items = await guidesRepository.getAll();
    return getRelated(guide, items, limit);
  },

  async getRelatedNews(article: NewsArticle, limit = 3) {
    const items = await newsRepository.getAll();
    return getRelated(article, items, limit);
  },

  async getRelatedReports(report: Report, limit = 3) {
    const items = await reportsRepository.getAll();
    return getRelated(report, items, limit);
  },
};
