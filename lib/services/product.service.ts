import { productsRepository } from '@/lib/repositories/products.repository';
import { matchesSearch, paginateItems, uniqueSorted } from '@/lib/utils/filters';
import type { ProductFilters } from '@/types/product';

export const productService = {
  async getFeaturedProducts(limit = 6) {
    const products = await productsRepository.getAll();
    return products
      .filter((product) => product.featured)
      .sort((left, right) => right.score - left.score)
      .slice(0, limit);
  },

  async getProducts(filters: ProductFilters) {
    const products = filters.categorySlug
      ? await productsRepository.getByCategory(filters.categorySlug)
      : await productsRepository.getAll();

    const filtered = products
      .filter((product) =>
        matchesSearch(
          [
            product.provider,
            product.name,
            product.summary,
            product.type,
            ...product.tags,
            ...product.features,
          ],
          filters.search,
        ),
      )
      .filter((product) =>
        filters.provider
          ? product.provider.toLowerCase() === filters.provider.toLowerCase()
          : true,
      )
      .filter((product) => (filters.featuredOnly ? product.featured : true))
      .filter((product) => (filters.minScore ? product.score >= filters.minScore : true))
      .sort((left, right) => {
        if (left.featured !== right.featured) {
          return Number(right.featured) - Number(left.featured);
        }

        return right.score - left.score;
      });

    return paginateItems(filtered, filters.page ?? 1, filters.pageSize ?? 9);
  },

  async getProviderOptions(categorySlug?: string) {
    const products = categorySlug
      ? await productsRepository.getByCategory(categorySlug)
      : await productsRepository.getAll();

    return uniqueSorted(products.map((product) => product.provider));
  },

  getByIds(ids: string[]) {
    return productsRepository.getByIds(ids);
  },
};
