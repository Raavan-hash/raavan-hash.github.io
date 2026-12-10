// Data layer: the only place that knows where retreat data lives.
import { programmes, retreatCardPhotos, retreatDates } from "@/data/sources/content";
import type { ImageAsset, RetreatDate, RetreatProgramme } from "@/types/domain";

export const retreatRepository = {
  async getProgrammes(): Promise<RetreatProgramme[]> {
    return programmes;
  },
  async getDates(): Promise<RetreatDate[]> {
    return retreatDates;
  },
  async getCardPhotos(): Promise<Record<string, ImageAsset[]>> {
    return retreatCardPhotos;
  },
};
