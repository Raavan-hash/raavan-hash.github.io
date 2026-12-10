// Business layer: site-wide content shaped for the pages.
import { siteRepository } from "@/data/repositories/site.repository";

// Local copies of each film's own YouTube still (maxresdefault), saved as WebP.
const thumb = (id: string) => `/images/film-${id}.webp`;

export const siteService = {
  getSiteInfo: () => siteRepository.getSiteInfo(),
  getChapters: () => siteRepository.getChapters(),
  getNavCards: () => siteRepository.getNavCards(),
  getFounderPortrait: () => siteRepository.getFounderPortrait(),

  async getVisit() {
    const [location, hours] = await Promise.all([siteRepository.getRetreatCentre(), siteRepository.getHours()]);
    return { location, hours };
  },

  async getArrivalRoute() {
    return siteRepository.getArrivalRoute();
  },

  async getVideos() {
    const videos = (await siteRepository.getVideos()).map((v) => ({ ...v, thumbnail: thumb(v.youtubeId) }));
    return {
      founder: videos.find((v) => v.placement === "founder") ?? null,
      films: videos.filter((v) => v.placement === "films"),
    };
  },
};
