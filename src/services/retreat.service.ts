// Business layer: retreat rules (only future dates, joined with their programme).
import { cacheLife } from "next/cache";
import { retreatRepository } from "@/data/repositories/retreat.repository";
import { formatDateRange, formatMoney } from "@/services/format";
import type { ImageAsset } from "@/types/domain";

export type UpcomingRetreat = {
  key: string;
  programmeSlug: string;
  programme: string;
  days: number;
  nights: number;
  photo: ImageAsset;
  word: string;
  meaning: string;
  pillars: string[];
  note: string;
  dateLabel: string;
  priceLabel: string;
  bookingUrl: string;
};

/** Upcoming retreat dates. Cached for a day, so past dates drop off daily. */
async function getUpcoming(limit = 6): Promise<UpcomingRetreat[]> {
  "use cache";
  cacheLife("days");

  const [programmes, dates, photos] = await Promise.all([
    retreatRepository.getProgrammes(),
    retreatRepository.getDates(),
    retreatRepository.getCardPhotos(),
  ]);
  const todayIso = new Date().toISOString().slice(0, 10);
  const bySlug = new Map(programmes.map((p) => [p.slug, p]));
  const seen = new Map<string, number>();

  return dates
    .filter((d) => d.end >= todayIso)
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, limit)
    .flatMap((d) => {
      const p = bySlug.get(d.programmeSlug);
      if (!p) return [];
      // each programme takes its own photographs in turn, so a card's picture says which retreat it is
      const own = photos[p.slug] ?? [];
      const n = (seen.get(p.slug) ?? 0) + 1;
      seen.set(p.slug, n);
      return [
        {
          key: `${d.programmeSlug}-${d.start}`,
          programmeSlug: d.programmeSlug,
          programme: p.name,
          days: p.days,
          nights: p.days - 1,
          photo: own[(n - 1) % own.length],
          word: p.word,
          meaning: p.meaning,
          pillars: p.pillars,
          note: p.note,
          dateLabel: formatDateRange(d.start, d.end),
          priceLabel: `from ${formatMoney(p.priceFrom)}`,
          bookingUrl: p.bookingUrl,
        },
      ];
    });
}

/** The lowest "from" price across programmes, for the close's one line. */
async function getLowestPrice(): Promise<string> {
  const programmes = await retreatRepository.getProgrammes();
  const min = Math.min(...programmes.map((p) => p.priceFrom.amount));
  return formatMoney({ amount: min, currency: "EUR" });
}

export const retreatService = { getUpcoming, getLowestPrice };
