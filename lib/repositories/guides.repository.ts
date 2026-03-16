import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { Guide } from '@/types/editorial';

const repository = new CollectionRepository<Guide>('guides');

export const guidesRepository = {
  getAll() {
    return repository.findAll();
  },
  async getBySlug(slug: string) {
    const items = await repository.findAll();
    return items.find((item) => item.slug === slug);
  },
};
