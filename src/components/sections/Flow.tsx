/**
 * The passage from the hero film into Visit: the client's ornamental meditation strip, slim, on white, gliding
 * left to right without end: four copies in a row, the row slides one copy's width and starts again, so whatever
 * leaves on the right is already coming back in on the left. Decoration only.
 */
export function Flow() {
  return (
    <div className="flow" aria-hidden="true">
      <div className="flow__track">
        {[0, 1, 2, 3].map((i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src="/images/hero-section-strip.webp" alt="" width={2135} height={273} className="flow__img" />
        ))}
      </div>
    </div>
  );
}
