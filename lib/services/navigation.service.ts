import { footerRepository } from '@/lib/repositories/footer.repository';
import { navigationRepository } from '@/lib/repositories/navigation.repository';

export const navigationService = {
  getNavigation() {
    return navigationRepository.getNavigation();
  },
  getFooter() {
    return footerRepository.getFooter();
  },
};
