import { awardsRepository } from '@/lib/repositories/awards.repository';
import { categoriesRepository } from '@/lib/repositories/categories.repository';
import { guidesRepository } from '@/lib/repositories/guides.repository';
import { newsRepository } from '@/lib/repositories/news.repository';
import { productsRepository } from '@/lib/repositories/products.repository';
import { reportsRepository } from '@/lib/repositories/reports.repository';
import { siteContentRepository } from '@/lib/repositories/site-content.repository';
import { toolsRepository } from '@/lib/repositories/tools.repository';

export const contentService = {
  async getHomePageData() {
    const [siteContent, categories, products, awards, guides, news, reports, tools] =
      await Promise.all([
        siteContentRepository.getSiteContent(),
        categoriesRepository.getAll(),
        productsRepository.getAll(),
        awardsRepository.getAll(),
        guidesRepository.getAll(),
        newsRepository.getAll(),
        reportsRepository.getAll(),
        toolsRepository.getAll(),
      ]);

    return {
      content: siteContent.home,
      categories,
      featuredProducts: products
        .filter((item) => item.featured)
        .sort((left, right) => right.score - left.score)
        .slice(0, 6),
      awards: awards.slice(0, 4),
      guides: guides.filter((item) => item.featured).slice(0, 3),
      news: news.slice(0, 3),
      reports: reports.slice(0, 3),
      tools: tools.filter((item) => item.featured).slice(0, 4),
    };
  },

  async getListingPageContent(
    pageKey: keyof Awaited<
      ReturnType<typeof siteContentRepository.getSiteContent>
    >['listingPages'],
  ) {
    const siteContent = await siteContentRepository.getSiteContent();
    return siteContent.listingPages[pageKey];
  },

  async getAboutPageData() {
    const [siteContent, categories] = await Promise.all([
      siteContentRepository.getSiteContent(),
      categoriesRepository.getAll(),
    ]);

    return {
      content: siteContent.about,
      categories,
    };
  },

  async getContactPageData() {
    const siteContent = await siteContentRepository.getSiteContent();
    return siteContent.contact;
  },

  async getDashboardPageContent() {
    const siteContent = await siteContentRepository.getSiteContent();
    return siteContent.dashboard;
  },
};
