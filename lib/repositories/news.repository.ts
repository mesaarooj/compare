import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { NewsArticle } from '@/types/editorial';

const repository = new CollectionRepository<NewsArticle>('news');

export const newsRepository = {
  getAll() {
    return repository.findAll();
  },
  async getBySlug(slug: string) {
    const items = await repository.findAll();
    return items.find((item) => item.slug === slug);
  },
};
