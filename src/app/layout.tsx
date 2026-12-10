import type { Metadata, Viewport } from "next";
import "./site.css";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gilda+Display&family=Lora:ital,wght@0,400..600;1,400&family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
