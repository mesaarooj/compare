import { categoriesRepository } from '@/lib/repositories/categories.repository';
import { guidesRepository } from '@/lib/repositories/guides.repository';
import { newsRepository } from '@/lib/repositories/news.repository';
import { toolsRepository } from '@/lib/repositories/tools.repository';
import { productService } from '@/lib/services/product.service';

interface CategoryPageFilters {
  slug: string;
  search?: string;
  provider?: string;
  featuredOnly?: boolean;
  page?: number;
}

export const categoryService = {
  getAllCategories() {
    return categoriesRepository.getAll();
  },

  getCategoryBySlug(slug: string) {
    return categoriesRepository.getBySlug(slug);
  },

  async getCategoryPageData(filters: CategoryPageFilters) {
    const category = await categoriesRepository.getBySlug(filters.slug);

    if (!category) {
      return null;
    }

    const [products, providerOptions, guides, news, tools] = await Promise.all([
      productService.getProducts({
        categorySlug: category.slug,
        search: filters.search,
        provider: filters.provider,
        featuredOnly: filters.featuredOnly,
        page: filters.page,
        pageSize: 6,
      }),
      productService.getProviderOptions(category.slug),
      guidesRepository.getAll(),
      newsRepository.getAll(),
      toolsRepository.getAll(),
    ]);

    return {
      category,
      products,
      providerOptions,
      guides: guides
        .filter((item) => category.guideIds.includes(item.id))
        .slice(0, 3),
      news: news.filter((item) => item.categorySlugs.includes(category.slug)).slice(0, 3),
      tools: tools.filter((item) => category.toolIds.includes(item.id)),
      featuredProducts: await productService.getByIds(category.featuredProductIds),
    };
  },
};
