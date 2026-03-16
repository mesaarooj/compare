import { CollectionRepository } from '@/lib/repositories/base.repository';
import type { User } from '@/types/auth';

const repository = new CollectionRepository<User>('users');

export const usersRepository = {
  getAll() {
    return repository.findAll();
  },
  async getByEmail(email: string) {
    const users = await repository.findAll();
    return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
  },
};
