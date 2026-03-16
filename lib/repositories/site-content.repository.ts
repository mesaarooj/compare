import { SingletonRepository } from '@/lib/repositories/base.repository';
import type { SiteContent } from '@/types/site-content';

const repository = new SingletonRepository<SiteContent>('site-content');

export const siteContentRepository = {
  getSiteContent() {
    return repository.get();
  },
};
