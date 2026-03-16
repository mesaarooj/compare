import { getData } from '@/lib/api/data-source';

export class CollectionRepository<T extends { id: string }> {
  constructor(private readonly resource: string) {}

  async findAll(): Promise<T[]> {
    return getData<T[]>(this.resource);
  }

  async findById(id: string): Promise<T | undefined> {
    const items = await this.findAll();
    return items.find((item) => item.id === id);
  }
}

export class SingletonRepository<T> {
  constructor(private readonly resource: string) {}

  async get(): Promise<T> {
    return getData<T>(this.resource);
  }
}
