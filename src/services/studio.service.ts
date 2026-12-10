// Business layer: the class times and prices, ready to set as two ruled groups of equal length.
import { studioRepository } from "@/data/repositories/studio.repository";

export const studioService = {
  async getClasses() {
    const [times, prices, location, types] = await Promise.all([
      studioRepository.getTimes(),
      studioRepository.getPrices(),
      studioRepository.getLocation(),
      studioRepository.getClassTypes(),
    ]);
    // The two groups sit side by side: keep them the same length so their rows line up.
    const n = Math.min(times.length, prices.length);
    return { times: times.slice(0, n), prices: prices.slice(0, n), location, types };
  },
};
