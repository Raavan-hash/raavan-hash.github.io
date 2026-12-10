import type { CSSProperties } from "react";
import type { ImageAsset } from "@/types/domain";

const STATEMENT =
  "Dr. Deepak Mittal founded Divine Soul Yoga in the foothills of the Himalayas and opened its first Dutch studio in Amsterdam in March 2021. He teaches yoga, Vipassana and *healing* to people who have never meditated before.";

const RING = "Dr. Deepak Mittal · Founder · Amsterdam since 2021 · ";

/**
 * About: "the statement". A pinned 240svh runway. The founder's statement lights up word by word at the pace of
 * the scroll; his portrait rises into an arch beside it, and a ring of type turns with the scroll on its edge.
 */
export function About({ founder }: { founder: ImageAsset }) {
  const words = STATEMENT.split(" ");
  return (
    <section className="sm sm-about" id="about" aria-labelledby="about-h" data-scroll="pin">
      <div className="sm-about__stage">
        <div className="wrap sm-about__grid">
          <div className="sm-about__text">
            <h2 id="about-h" className="sm-about__statement" style={{ "--n": words.length } as CSSProperties}>
              {words.map((w, i) => {
                const em = w.startsWith("*");
                const word = w.replace(/\*/g, "");
                return (
                  <span key={i} className="sm-about__w" style={{ "--w": i } as CSSProperties}>
                    {em ? <em>{word}</em> : word}{" "}
                  </span>
                );
              })}
            </h2>
            <p className="sm-about__sign">
              <span>Dr. Deepak Mittal</span>
              Founder of Divine Soul Yoga
            </p>
            <ul className="sm-about__facts">
              <li>
                <span>Himalayas</span>Where the practice began
              </li>
              <li>
                <span>2021</span>The Amsterdam studio opens
              </li>
              <li>
                <span>First-timers</span>Welcome in every class
              </li>
            </ul>
          </div>

          <div className="sm-about__visual">
            <figure className="sm-about__arch">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={founder.src} alt={founder.alt} width={founder.width} height={founder.height} loading="lazy" />
            </figure>
            <svg className="sm-about__ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="sm-ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <circle cx="100" cy="100" r="98" />
              <text>
                <textPath href="#sm-ring-path">{RING.repeat(2)}</textPath>
              </text>
              <g transform="translate(100 100)" className="sm-about__bindu">
                <circle r="16" fill="none" strokeWidth="1.6" />
                <circle r="5" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
