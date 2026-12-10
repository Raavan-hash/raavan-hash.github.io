import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";

const TITLE = "Divine Soul Yoga: yoga retreats near Utrecht and classes in Amsterdam";
const DESCRIPTION =
  "Three- and four-day yoga and Vipassana retreats in a forest farmhouse in Hollandsche Rading, from €249, and morning and evening classes in Amsterdam.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: "website", title: TITLE, description: "Yoga and Vipassana retreats in a forest farmhouse near Utrecht, from €249.", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/brand-mark.webp" },
  other: { "site-kind": "other", "page-type": "place", "page-kind": "place" },
};

export const viewport: Viewport = { themeColor: "#ffefe2", width: "device-width", initialScale: 1, viewportFit: "cover" };

// The kit's palette as start.mjs printed it from the client's own colours (start.mjs brand).
const PALETTE = `:root {
  --p-bg: #ffefe2; --p-surface: #f5e4d9; --p-ink: #44233b; --p-muted: #775a69;
  --p-accent: #7e4555; --p-accent-ink: #ffefe2; --p-action: #7e4555; --p-action-ink: #ffefe2;
  --p-inv-bg: #44233b; --p-inv-surface: #502f45; --p-inv-ink: #ffefe2; --p-inv-muted: #baa1a4;
  --p-inv-accent: #ffefe2; --p-inv-accent-ink: #44233b; --p-inv-action: #ffefe2; --p-inv-action-ink: #44233b;
  --font-display: "Bricolage Grotesque", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.03em;
}`;

// The hero's words wait for motion.js (700ms safety mark); moments wait for their module (2.5s mark).
const ENTER = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-type="place" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..600&family=Figtree:wght@400..600&family=Cormorant+Garamond:ital,wght@1,400;1,500&family=Instrument+Serif:ital@0;1&family=DM+Serif+Display:ital@0;1&display=swap"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/photo-chapters/moment.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
