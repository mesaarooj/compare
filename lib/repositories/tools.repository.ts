import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { Tool } from '@/types/tool';

const repository = new CollectionRepository<Tool>('tools');

export const toolsRepository = {
  getAll() {
    return repository.findAll();
  },
  async getByIds(ids: string[]) {
    const items = await repository.findAll();
    const map = new Map(items.map((item) => [item.id, item]));
    return ids.map((id) => map.get(id)).filter(Boolean) as Tool[];
  },
};
