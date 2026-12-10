// Presentation layer: the home page. It only talks to services, never to data sources.
/* type: place (a yoga studio and retreat centre)
   deal: hero = the client's scroll film (kept by the client's choice, waived), nav nav-cards, footer footer-visit,
         rhythm space, buttons solid, mark = the client's logo, offer pair, place bleed, type moment name
         (close-word), close close-word; palette = the client's own colours (start.mjs brand), type bricolage
   moments: photo-chapters in #stay (a retreat shown in four photographs), word-highlight in #about (the founding
            story lights up as it is read) */
import { KitScripts } from "@/components/kit/KitScripts";
import { MotionLayer } from "@/components/kit/MotionLayer";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { About } from "@/components/sections/About";
import { Classes } from "@/components/sections/Classes";
import { Closing } from "@/components/sections/Closing";
import { Films } from "@/components/sections/Films";
import { Flow } from "@/components/sections/Flow";
import { Header } from "@/components/sections/Header";
import { HeroFilm } from "@/components/sections/HeroFilm";
import { Retreats } from "@/components/sections/Retreats";
import { StayFilm } from "@/components/sections/StayFilm";
import { Teachers } from "@/components/sections/Teachers";
import { Visit } from "@/components/sections/Visit";
import { retreatService } from "@/services/retreat.service";
import { siteService } from "@/services/site.service";
import { studioService } from "@/services/studio.service";

export default async function Home() {
  const [site, navCards, upcoming, fromPrice, classes, visit, chapters, videos, portrait] = await Promise.all([
    siteService.getSiteInfo(),
    siteService.getNavCards(),
    retreatService.getUpcoming(12),
    retreatService.getLowestPrice(),
    studioService.getClasses(),
    siteService.getVisit(),
    siteService.getChapters(),
    siteService.getVideos(),
    siteService.getFounderPortrait(),
  ]);

  const youtube = site.socials.find((s) => s.label === "YouTube")?.href;

  return (
    <>
      <Header site={site} cards={navCards} />
      <main id="top">
        <HeroFilm
          greeting="Goedemorgen,"
          title="Yoga retreats in a forest near Utrecht"
          primaryHref="#retreats"
          primaryLabel="See retreat dates"
          secondaryHref="#classes"
          secondaryLabel="View Amsterdam classes"
        />
        <Flow />
        <Visit location={visit.location} hours={visit.hours} studio={classes.location} />
        <Classes types={classes.types} times={classes.times} prices={classes.prices} location={classes.location} bookingUrl={site.bookingUrl} />
        <Retreats upcoming={upcoming} />
        <StayFilm chapters={chapters} />
        <About founder={portrait} />
        <Teachers founderFilm={videos.founder} />
        <Films films={videos.founder ? [...videos.films.slice(0, 1), videos.founder, ...videos.films.slice(1)] : videos.films} channelUrl={youtube} />
      </main>
      <Closing site={site} location={visit.location} hours={visit.hours} fromPrice={fromPrice} />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={site.mainAction.href}>
          {site.mainAction.label}
        </a>
      </nav>
      <KitScripts />
      <MotionLayer />
      <ScrollMotion />
    </>
  );
}
