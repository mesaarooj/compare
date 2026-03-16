import { awardsRepository } from '@/lib/repositories/awards.repository';
import { categoriesRepository } from '@/lib/repositories/categories.repository';
import { guidesRepository } from '@/lib/repositories/guides.repository';
import { newsRepository } from '@/lib/repositories/news.repository';
import { productsRepository } from '@/lib/repositories/products.repository';
import { reportsRepository } from '@/lib/repositories/reports.repository';
import { toolsRepository } from '@/lib/repositories/tools.repository';

export const dashboardService = {
  async getDashboardData() {
    const [categories, products, guides, news, reports, awards, tools] =
      await Promise.all([
        categoriesRepository.getAll(),
        productsRepository.getAll(),
        guidesRepository.getAll(),
        newsRepository.getAll(),
        reportsRepository.getAll(),
        awardsRepository.getAll(),
        toolsRepository.getAll(),
      ]);

    return {
      counts: {
        categories: categories.length,
        products: products.length,
        guides: guides.length,
        news: news.length,
        reports: reports.length,
        awards: awards.length,
        tools: tools.length,
      },
      categories: categories.slice(0, 8),
      products: products.slice(0, 8),
      guides: guides.slice(0, 6),
      news: news.slice(0, 6),
      reports: reports.slice(0, 6),
      awards: awards.slice(0, 4),
      tools: tools.slice(0, 6),
    };
  },
};
