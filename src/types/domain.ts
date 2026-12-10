// Domain models shared by all three layers (data → services → presentation).

export type Money = { amount: number; currency: "EUR" };

export type ImageAsset = { src: string; alt: string; width: number; height: number };

export type RetreatProgramme = {
  slug: string;
  name: string;
  days: number;
  priceFrom: Money;
  bookingUrl: string;
  /** The practice's own word (Pali or Sanskrit), what it means, the practices it rests on, and one line on the format. */
  word: string;
  meaning: string;
  pillars: string[];
  note: string;
};

export type RetreatDate = { programmeSlug: string; start: string; end: string }; // ISO yyyy-mm-dd

export type RowIcon = "sunrise" | "sunset" | "mountain" | "lotus" | "mat" | "chakras" | "moon" | "spiral";

/** One ruled row: a name, an optional line under it, a value on the right; an optional accent word and icon. */
export type Row = { name: string; detail?: string; value: string; kicker?: string; icon?: RowIcon };

export type Hours = { days: string; dataDays: string; time: string };

export type Location = {
  name: string;
  street: string;
  postcode: string;
  town: string;
  mapsUrl: string;
};

export type Chapter = { title: string; text: string; image: ImageAsset };

export type VideoItem = { youtubeId: string; title: string; placement: "founder" | "films" };

export type NavCard = { title: string; line: string; href: string; image: ImageAsset };

export type SiteInfo = {
  name: string;
  email: string;
  phone: string;
  bookingUrl: string;
  mainAction: { label: string; href: string };
  socials: { label: string; href: string }[];
  nav: { label: string; href: string }[];
};

export type LngLat = [number, number];

/** The walk from the station to the retreat centre, for the navigation map. */
export type ArrivalRoute = {
  from: string;
  to: string;
  start: LngLat;
  end: LngLat;
  distanceM: number;
  minutes: number;
  /** The walking path on public streets, station to the gate. */
  path: LngLat[];
  /** Gate to house: not mapped, drawn dashed until the client confirms the drive. */
  drive: LngLat[];
};
