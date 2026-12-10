// Presentation layer: every content page (About, Team, Healing, ...) through one route. It only talks to services.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KitScripts } from "@/components/kit/KitScripts";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { PageView } from "@/components/pages/PageView";
import { Closing } from "@/components/sections/Closing";
import { Header } from "@/components/sections/Header";
import { pageService } from "@/services/page.service";
import { retreatService } from "@/services/retreat.service";
import { siteService } from "@/services/site.service";
import "../pages.css";

// these pages read their slug before rendering: a short blocking navigation is fine for static pages
export const instant = false;

export async function generateStaticParams() {
  return (await pageService.getSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await pageService.getPage((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    openGraph: { title: page.title, description: page.description, images: [page.hero.image.src] },
  };
}

export default async function ContentRoute({ params }: { params: Promise<{ slug: string }> }) {
  const page = await pageService.getPage((await params).slug);
  if (!page) notFound();
  const [site, navCards, fromPrice, visit] = await Promise.all([
    siteService.getSiteInfo(),
    siteService.getNavCards(),
    retreatService.getLowestPrice(),
    siteService.getVisit(),
  ]);

  return (
    <>
      <Header site={site} cards={navCards} />
      <main id="top" className="pg">
        <PageView page={page} />
      </main>
      <Closing site={site} location={visit.location} hours={visit.hours} fromPrice={fromPrice} />
      <KitScripts />
      <ScrollMotion />
    </>
  );
}
