// Data layer: Amsterdam studio classes and prices.
import { classPrices, classTimes, classTypes, studio } from "@/data/sources/content";
import type { Location, Row } from "@/types/domain";

export const studioRepository = {
  async getTimes(): Promise<Row[]> {
    return classTimes;
  },
  async getPrices(): Promise<Row[]> {
    return classPrices;
  },
  async getClassTypes(): Promise<string[]> {
    return classTypes;
  },
  async getLocation(): Promise<Location> {
    return studio;
  },
};
