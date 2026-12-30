/* Visuals that belong to the Open infrastructure page only. */

const RINGS = [
  { name: "Apps", hue: "--brand-blue", r: 150 },
  { name: "Services", hue: "--brand-purple", r: 114 },
  { name: "API and SDK", hue: "--brand-maeve", r: 78 },
  { name: "Protocols", hue: "--brand-rose", r: 42 },
];

/** The layers as concentric rings: open protocols at the core, apps on the outside. */
export function OpenRings() {
  return (
    <figure aria-label="Layers of Medialane, from protocols at the core to apps on the outside" className="mx-auto w-full max-w-[24rem]">
      <svg viewBox="0 0 320 320" className="w-full" aria-hidden>
        {RINGS.map((ring) => (
          <circle key={ring.name} cx="160" cy="160" r={ring.r} fill={`hsl(var(${ring.hue}))`} />
        ))}
        {RINGS.map((ring, index) => {
          const next = RINGS[index + 1]?.r ?? 0;
          const y = 160 - (ring.r + next) / 2 + 5;
          return (
            <text key={ring.name} x="160" y={index === RINGS.length - 1 ? 165 : y} textAnchor="middle" className="fill-white text-[13px] font-semibold">
              {ring.name}
            </text>
          );
        })}
      </svg>
    </figure>
  );
}
