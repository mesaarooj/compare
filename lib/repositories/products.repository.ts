import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { Product } from '@/types/product';

const repository = new CollectionRepository<Product>('products');

export const productsRepository = {
  getAll() {
    return repository.findAll();
  },
  async getByCategory(categorySlug: string) {
    const items = await repository.findAll();
    return items.filter((item) => item.categorySlug === categorySlug);
  },
  async getByIds(ids: string[]) {
    const items = await repository.findAll();
    const map = new Map(items.map((item) => [item.id, item]));
    return ids.map((id) => map.get(id)).filter(Boolean) as Product[];
  },
};
