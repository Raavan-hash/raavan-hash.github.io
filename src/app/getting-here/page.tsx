import type { Metadata } from "next";
import { RouteFilm } from "@/components/sections/RouteFilm";
import { siteService } from "@/services/site.service";
import "./route.css";

export const metadata: Metadata = {
  title: "Getting here: the walk from Hollandsche Rading station | Divine Soul Yoga",
  description: "Fly the seven-minute walk from Hollandsche Rading station to Divine Soul Yoga at Vuursche Dreef 48.",
};

/** The navigation page: the route from the station as a 3D film over the satellite map, scrolled through. */
export default async function GettingHere() {
  const route = await siteService.getArrivalRoute();
  return (
    <main className="walk-page">
      <RouteFilm
        src="/video/route.mp4"
        poster="/images/route-poster.jpg"
        seconds={16}
        label={`The walk from ${route.from} to ${route.to}, about ${route.distanceM} metres, ${route.minutes} minutes on foot`}
      />
    </main>
  );
}
