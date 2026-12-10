// The shape of the content pages (About, Team, Healing, ...): a hero, then a list of blocks the page view draws.

export type Pic = { src: string; alt: string };

/** A heading in two parts: the plain words, then the words set in gold italic. */
export type Heading = { t: string; em?: string };

export type Block =
  | { type: "story"; heading: Heading; paras: string[]; image?: Pic; flip?: boolean }
  | { type: "points"; heading: Heading; lead?: string; items: { title: string; text: string }[] }
  | { type: "people"; heading: Heading; items: { name: string; role: string; paras: string[]; image?: Pic }[] }
  | { type: "gallery"; heading?: Heading; images: Pic[] }
  | { type: "quotes"; heading: Heading; items: { name: string; text: string }[] }
  | { type: "faq"; heading: Heading; items: { q: string; a: string }[] }
  | { type: "facts"; heading: Heading; groups: { title: string; rows: { label: string; value: string; href?: string }[] }[] }
  | { type: "links"; heading: Heading; items: { title: string; text: string; href: string; image?: Pic }[] }
  | { type: "legal"; sections: LegalSection[] }
  | { type: "cta"; heading: Heading; text: string; action: { label: string; href: string } };

export type LegalSection = { heading: string; paras: string[] };

export type ContentPage = {
  slug: string;
  /** browser title and search description */
  title: string;
  description: string;
  /** the label used in menus and the footer */
  label: string;
  hero: { heading: Heading; lead: string; image: Pic };
  blocks: Block[];
};
