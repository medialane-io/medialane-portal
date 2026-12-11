/* Visuals that belong to the Global markets page only. */

const HOURS = 24;
const HUES = ["--brand-blue", "--brand-purple", "--brand-maeve", "--brand-rose", "--brand-orange"];

/** A 24-hour dial with every hour lit: the market never closes. */
export function AlwaysOpenDial() {
  const radius = 120;
  const center = 150;
  return (
    <figure aria-label="The market is open 24 hours a day, every day" className="relative mx-auto w-full max-w-[22rem]">
      <svg viewBox="-45 -15 390 330" className="w-full" aria-hidden>
        {Array.from({ length: HOURS }, (_, hour) => {
          const angle = (hour / HOURS) * Math.PI * 2 - Math.PI / 2;
          const inner = radius - 22;
          const x1 = center + Math.cos(angle) * inner;
          const y1 = center + Math.sin(angle) * inner;
          const x2 = center + Math.cos(angle) * radius;
          const y2 = center + Math.sin(angle) * radius;
          const hue = HUES[Math.floor((hour / HOURS) * HUES.length)];
          return <line key={hour} x1={x1} y1={y1} x2={x2} y2={y2} stroke={`hsl(var(${hue}))`} strokeWidth={13} strokeLinecap="round" />;
        })}
        {[0, 6, 12, 18].map((hour) => {
          const angle = (hour / HOURS) * Math.PI * 2 - Math.PI / 2;
          return (
            <text
              key={hour}
              x={center + Math.cos(angle) * (radius + 34)}
              y={center + Math.sin(angle) * (radius + 26) + 5}
              textAnchor="middle"
              className="fill-foreground/45 text-[13px] font-medium"
            >
              {String(hour).padStart(2, "0")}:00
            </text>
          );
        })}
      </svg>
      <figcaption className="absolute inset-0 grid place-items-center text-center">
        <span>
          <span className="block font-display text-5xl font-semibold text-foreground">Open</span>
          <span className="mt-1 block text-sm text-foreground/60">Every hour, every day</span>
        </span>
      </figcaption>
    </figure>
  );
}
