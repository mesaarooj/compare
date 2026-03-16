import { SingletonRepository } from '@/lib/repositories/base.repository';
import type { NavigationData } from '@/types/navigation';

const repository = new SingletonRepository<NavigationData>('navigation');

export const navigationRepository = {
  getNavigation() {
    return repository.get();
  },
};
