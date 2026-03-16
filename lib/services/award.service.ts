import { awardsRepository } from '@/lib/repositories/awards.repository';

export const awardService = {
  getAwards() {
    return awardsRepository.getAll();
  },

  async getFeaturedAwards(limit = 4) {
    const awards = await awardsRepository.getAll();
    return awards.slice(0, limit);
  },
};
