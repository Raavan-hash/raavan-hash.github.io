import Link from "next/link";
import { Fragment } from "react";
import { Flow } from "@/components/sections/Flow";
import type { Block, ContentPage, Heading } from "@/types/pages";

/** A heading in the house serif: the plain words, then the gold italic words. */
function H({ h, id, as: Tag = "h2" }: { h: Heading; id?: string; as?: "h1" | "h2" }) {
  return (
    <Tag id={id} className={Tag === "h1" ? "pg-hero__title" : "pg-h"}>
      {h.t} {h.em && <em>{h.em}</em>}
    </Tag>
  );
}

const external = (href: string) => /^https?:/.test(href);

function BlockView({ b, i }: { b: Block; i: number }) {
  const id = `b${i}`;
  switch (b.type) {
    case "story":
      return (
        <section className={`pg-sec pg-story${b.flip ? " pg-story--flip" : ""}${b.image ? "" : " pg-story--text"}`} aria-labelledby={id}>
          <div className="pg-wrap pg-story__grid">
            <div className="pg-story__text pg-rise">
              <H h={b.heading} id={id} />
              {b.paras.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            {b.image && (
              <figure className="pg-story__pic pg-rise">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image.src} alt={b.image.alt} loading="lazy" />
              </figure>
            )}
          </div>
        </section>
      );
    case "points":
      return (
        <section className="pg-sec pg-points" aria-labelledby={id}>
          <div className="pg-wrap">
            <div className="pg-head pg-rise">
              <H h={b.heading} id={id} />
              {b.lead && <p className="pg-lead">{b.lead}</p>}
            </div>
            <ul className="pg-points__list" data-n={b.items.length}>
              {b.items.map((it) => (
                <li key={it.title} className="pg-point pg-rise">
                  <span className="pg-point__mark" aria-hidden="true" />
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "people":
      return (
        <section className="pg-sec pg-people" aria-labelledby={id}>
          <div className="pg-wrap">
            <div className="pg-head pg-rise">
              <H h={b.heading} id={id} />
            </div>
            {b.items.map((p, k) => (
              <article key={p.name} className={`pg-person pg-rise${k % 2 ? " pg-person--flip" : ""}`}>
                {p.image && (
                  <figure className="pg-person__pic">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image.src} alt={p.image.alt} loading="lazy" />
                  </figure>
                )}
                <div className="pg-person__text">
                  <h3>{p.name}</h3>
                  <p className="pg-person__role">{p.role}</p>
                  {p.paras.map((t) => (
                    <p key={t.slice(0, 32)}>{t}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    case "gallery":
      return (
        <section className="pg-sec pg-gallery" aria-labelledby={b.heading ? id : undefined} aria-label={b.heading ? undefined : "Photographs"}>
          <div className="pg-wrap">
            {b.heading && (
              <div className="pg-head pg-rise">
                <H h={b.heading} id={id} />
              </div>
            )}
            <ul className="pg-gallery__grid" data-n={b.images.length}>
              {b.images.map((im) => (
                <li key={im.src} className="pg-rise">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={im.src} alt={im.alt} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "quotes":
      return (
        <section className="pg-sec pg-quotes" aria-labelledby={id}>
          <div className="pg-wrap">
            <div className="pg-head pg-rise">
              <H h={b.heading} id={id} />
            </div>
            <ul className="pg-quotes__list">
              {b.items.map((q) => (
                <li key={q.name} className="pg-quote pg-rise">
                  <blockquote>
                    <p>{q.text}</p>
                  </blockquote>
                  <p className="pg-quote__name">{q.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "faq":
      return (
        <section className="pg-sec pg-faq" aria-labelledby={id}>
          <div className="pg-wrap pg-narrow">
            <div className="pg-head pg-rise">
              <H h={b.heading} id={id} />
            </div>
            {b.items.map((f, k) => (
              <details key={f.q} className="pg-faq__item" open={k === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      );
    case "facts":
      return (
        <section className="pg-sec pg-facts" aria-labelledby={id}>
          <div className="pg-wrap">
            <div className="pg-head pg-rise">
              <H h={b.heading} id={id} />
            </div>
            <div className="pg-facts__grid" data-n={b.groups.length}>
              {b.groups.map((g) => (
                <div key={g.title} className="pg-facts__group pg-rise">
                  <h3>{g.title}</h3>
                  <dl>
                    {g.rows.map((r) => (
                      <Fragment key={r.label + r.value}>
                        <dt>{r.label}</dt>
                        <dd>
                          {r.href ? (
                            <a href={r.href} {...(external(r.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                              {r.value}
                            </a>
                          ) : (
                            r.value
                          )}
                        </dd>
                      </Fragment>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case "links":
      return (
        <section className="pg-sec pg-links" aria-labelledby={id}>
          <div className="pg-wrap">
            <div className="pg-head pg-rise">
              <H h={b.heading} id={id} />
            </div>
            <ul className="pg-links__list">
              {b.items.map((l) => (
                <li key={l.title} className="pg-rise">
                  <a className="pg-link" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.image && (
                      <span className="pg-link__pic">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={l.image.src} alt="" loading="lazy" />
                      </span>
                    )}
                    <span className="pg-link__text">
                      <span className="pg-link__title">{l.title}</span>
                      <span className="pg-link__line">{l.text}</span>
                      <span className="pg-link__go">Read it</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "legal":
      return (
        <section className="pg-sec pg-legal" aria-label="The notice in full">
          <div className="pg-wrap pg-narrow">
            {b.sections.map((s) => (
              <div key={s.heading} className="pg-legal__part">
                <h2>{s.heading}</h2>
                {s.paras.map((p, k) =>
                  p.startsWith("•") ? (
                    <p key={k} className="pg-legal__item">
                      {p.replace(/^•\s*/, "")}
                    </p>
                  ) : (
                    <p key={k}>{p}</p>
                  ),
                )}
              </div>
            ))}
          </div>
        </section>
      );
    case "cta":
      return (
        <section className="pg-sec pg-cta" aria-labelledby={id}>
          <div className="pg-wrap pg-cta__inner pg-rise">
            <div>
              <H h={b.heading} id={id} />
              <p>{b.text}</p>
            </div>
            <a
              className="pg-btn"
              href={b.action.href}
              {...(external(b.action.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {b.action.label}
            </a>
          </div>
        </section>
      );
  }
}

/**
 * A content page in the home page's design: a full-width photograph with the title over it, the ornamental strip,
 * then the page's blocks (stories beside photographs, points, people, galleries, guest words, questions, facts,
 * press links, the legal text, a closing call). Everything is visible without scripting; the blocks rise in gently
 * where the browser can tie that to the scroll.
 */
export function PageView({ page }: { page: ContentPage }) {
  return (
    <>
      <section className="pg-hero" aria-labelledby="pg-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pg-hero__img" src={page.hero.image.src} alt={page.hero.image.alt} />
        <div className="pg-hero__shade" aria-hidden="true" />
        <div className="pg-wrap pg-hero__text">
          <Link className="pg-hero__back" href="/">
            Divine Soul Yoga
          </Link>
          <H h={page.hero.heading} id="pg-title" as="h1" />
          <p className="pg-hero__lead">{page.hero.lead}</p>
        </div>
      </section>
      <Flow />
      {page.blocks.map((b, i) => (
        <BlockView key={i} b={b} i={i} />
      ))}
    </>
  );
}
