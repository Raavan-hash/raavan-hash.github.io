// Data layer: the only place that knows where the content pages live.
import { contentPages } from "@/data/sources/pages";
import type { ContentPage } from "@/types/pages";

export const pageRepository = {
  async getAll(): Promise<ContentPage[]> {
    return contentPages;
  },
};
