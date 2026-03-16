import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { Report } from '@/types/editorial';

const repository = new CollectionRepository<Report>('reports');

export const reportsRepository = {
  getAll() {
    return repository.findAll();
  },
  async getBySlug(slug: string) {
    const items = await repository.findAll();
    return items.find((item) => item.slug === slug);
  },
};
