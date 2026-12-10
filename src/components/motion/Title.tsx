import { Fragment, type CSSProperties } from "react";

export type TitlePart = { t: string; em?: boolean };

/** A section headline in the serif, each word in its own mask so it can rise on reveal; one part may be italic. */
export function Title({ id, parts, className = "" }: { id: string; parts: TitlePart[]; className?: string }) {
  let i = 0;
  const label = parts.map((p) => p.t).join(" ");
  return (
    <h2 id={id} className={`sm-title ${className}`} aria-label={label} data-reveal="">
      {parts.map((p, k) => (
        <span key={k} className={p.em ? "sm-title__em" : undefined} aria-hidden="true">
          {p.t.split(" ").map((w) => {
            const n = i++;
            return (
              <Fragment key={n}>
                <span className="w">
                  <span style={{ "--i": n } as CSSProperties}>{p.em ? <em>{w}</em> : w}</span>
                </span>{" "}
              </Fragment>
            );
          })}
        </span>
      ))}
    </h2>
  );
}
