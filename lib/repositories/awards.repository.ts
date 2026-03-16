import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { Award } from '@/types/award';

const repository = new CollectionRepository<Award>('awards');

export const awardsRepository = {
  getAll() {
    return repository.findAll();
  },
  async getBySlug(slug: string) {
    const items = await repository.findAll();
    return items.find((item) => item.slug === slug);
  },
};
