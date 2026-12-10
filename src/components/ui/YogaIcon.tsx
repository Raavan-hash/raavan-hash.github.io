import type { RowIcon } from "@/types/domain";

/** Fine line icons for the class and price cards, drawn on one 24px grid with one stroke weight. */
const PATHS: Record<RowIcon, React.ReactNode> = {
  // the sun half risen over the horizon, three rays
  sunrise: (
    <>
      <path d="M3 17h18M7 17a5 5 0 0 1 10 0" />
      <path d="M12 6v3M5.6 9.6l2 2M18.4 9.6l-2 2" />
      <path d="M9 20.5h6" />
    </>
  ),
  // the sun half set, the light lying low
  sunset: (
    <>
      <path d="M3 15h18M7 15a5 5 0 0 1 10 0" />
      <path d="M6 18.5h12M9 21h6" />
      <path d="M12 4v2.5" />
    </>
  ),
  // two mountains and a small sun
  mountain: (
    <>
      <path d="M2.5 19.5 9 9.5l3.6 5.4M10.8 19.5l5.2-7.5 5.5 7.5H2.5" />
      <circle cx="17.5" cy="5.5" r="1.8" />
    </>
  ),
  // a lotus of three petals on the water
  lotus: (
    <>
      <path d="M12 18c-2.2-2-3.2-4.4-3.2-7.2C8.8 8 10 6 12 4.5c2 1.5 3.2 3.5 3.2 6.3 0 2.8-1 5.2-3.2 7.2Z" />
      <path d="M12 18c-3.4.3-6.4-1-8.4-4 2.2-1 4.3-1.1 6.2-.3M12 18c3.4.3 6.4-1 8.4-4-2.2-1-4.3-1.1-6.2-.3" />
      <path d="M4 21h16" />
    </>
  ),
  // a rolled mat
  mat: (
    <>
      <rect x="3" y="9" width="18" height="6.5" rx="3.25" />
      <circle cx="17.8" cy="12.25" r="1.6" />
    </>
  ),
  // the seven chakras, root to crown, each in its own colour
  chakras: (
    <>
      {[
        ["#c2453b", 21.2],
        ["#d9792f", 18.2],
        ["#d9b23a", 15.2],
        ["#5e9a5a", 12.2],
        ["#3f7fae", 9.2],
        ["#4a4f9a", 6.2],
        ["#8a5fa0", 3.2],
      ].map(([c, y]) => (
        <circle key={String(y)} cx="12" cy={Number(y)} r="1.25" fill={String(c)} stroke="none" />
      ))}
    </>
  ),
  // the moon turning through its month
  moon: (
    <>
      <path d="M15.5 3.8a8.5 8.5 0 1 0 4.7 12.6A7 7 0 0 1 15.5 3.8Z" />
      <circle cx="18.5" cy="6" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  // energy, a spiral opening outward
  spiral: (
    <path d="M12 12.2c0-.9.8-1.4 1.6-1.1 1.2.5 1.4 2.2.5 3.2-1.4 1.5-3.9 1.1-5-.6-1.5-2.3-.4-5.3 1.9-6.4 3-1.5 6.6.1 7.7 3.2 1.4 3.8-.8 7.9-4.6 9-4.4 1.3-9-1.4-10-5.8" />
  ),
};

export function YogaIcon({ name, className }: { name: RowIcon; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
