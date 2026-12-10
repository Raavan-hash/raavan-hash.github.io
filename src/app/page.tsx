// Presentation layer: the home page. It only talks to services, never to data sources.
/* Hallmark redesign (full): shape Photographic, job book. Hero kept (the client's scroll film), then the
   retreats as a Switcher, the stay (the hall, then four steps), the classes (the kept lotus film), the founder
   and the guides, the films as rows on the plum band, the visit facts beside the farmhouse, the footer mast. */
import { About } from "@/components/sections/About";
import { Classes } from "@/components/sections/Classes";
import { Closing } from "@/components/sections/Closing";
import { Films } from "@/components/sections/Films";
import { Header } from "@/components/sections/Header";
import { HeroFilm } from "@/components/sections/HeroFilm";
import { Retreats } from "@/components/sections/Retreats";
import { Stay } from "@/components/sections/Stay";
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
          wordmark="Divine Soul"
          title="Yoga retreats in a forest near Utrecht"
          primaryHref="#retreats"
          primaryLabel="See retreat dates"
          secondaryHref="#classes"
          secondaryLabel="View Amsterdam classes"
        />
        <Retreats upcoming={upcoming} />
        <Stay chapters={chapters} />
        <Classes types={classes.types} times={classes.times} prices={classes.prices} location={classes.location} bookingUrl={site.bookingUrl} />
        <About founder={portrait} founderFilm={videos.founder} />
        <Films films={videos.films} channelUrl={youtube} />
        <Visit location={visit.location} hours={visit.hours} studio={classes.location} />
      </main>
      <Closing site={site} location={visit.location} hours={visit.hours} fromPrice={fromPrice} />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={site.mainAction.href}>
          {site.mainAction.label}
        </a>
      </nav>
    </>
  );
}
