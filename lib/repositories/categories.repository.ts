import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { Category } from '@/types/category';

const repository = new CollectionRepository<Category>('categories');

export const categoriesRepository = {
  getAll() {
    return repository.findAll();
  },
  async getBySlug(slug: string) {
    const items = await repository.findAll();
    return items.find((item) => item.slug === slug);
  },
};
