import { SingletonRepository } from '@/lib/repositories/base.repository';
import type { FooterData } from '@/types/navigation';

const repository = new SingletonRepository<FooterData>('footer');

export const footerRepository = {
  getFooter() {
    return repository.get();
  },
};
