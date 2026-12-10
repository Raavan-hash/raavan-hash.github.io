// Data layer: site-wide content (contact, places, the stay, media).
import { arrivalRoute, chapters, founderPortrait, navCards, retreatCentre, sessionHours, site, videos } from "@/data/sources/content";
import type { ArrivalRoute, Chapter, Hours, ImageAsset, Location, NavCard, SiteInfo, VideoItem } from "@/types/domain";

export const siteRepository = {
  async getSiteInfo(): Promise<SiteInfo> {
    return site;
  },
  async getRetreatCentre(): Promise<Location> {
    return retreatCentre;
  },
  async getHours(): Promise<Hours[]> {
    return sessionHours;
  },
  async getChapters(): Promise<Chapter[]> {
    return chapters;
  },
  async getNavCards(): Promise<NavCard[]> {
    return navCards;
  },
  async getFounderPortrait(): Promise<ImageAsset> {
    return founderPortrait;
  },
  async getArrivalRoute(): Promise<ArrivalRoute> {
    return arrivalRoute;
  },
  async getVideos(): Promise<VideoItem[]> {
    return videos;
  },
};
