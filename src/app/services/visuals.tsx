/* Visuals that belong to the Services page only. */

/** A small glyph for each token standard: one square, a stack of copies, or a pile of coins. */
export function StandardGlyph({ kind }: { kind: "unique" | "edition" | "coin" }) {
  if (kind === "unique") return <span aria-hidden className="block h-14 w-14 rounded-2xl bg-[hsl(var(--brand-blue))]" />;
  if (kind === "edition")
    return (
      <span aria-hidden className="relative block h-14 w-20">
        {[0, 1, 2].map((index) => (
          <span key={index} style={{ left: `${index * 0.75}rem`, top: `${(2 - index) * 0.3}rem`, opacity: 0.45 + index * 0.27 }} className="absolute h-12 w-12 rounded-2xl bg-[hsl(var(--brand-purple))]" />
        ))}
      </span>
    );
  return (
    <span aria-hidden className="flex h-14 items-end gap-1.5">
      {[2.2, 3, 3.5, 2.6].map((height, index) => (
        <span key={index} style={{ height: `${height}rem` }} className="block w-5 rounded-full bg-[hsl(var(--brand-orange))]" />
      ))}
    </span>
  );
}
