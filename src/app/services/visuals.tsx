/* Visuals that belong to the Services page only. */

/** A service as nested layers: the template holds a collection, the collection holds assets, the assets allow actions. */
export function ServiceNesting() {
  return (
    <figure aria-label="Structure of a service" className="w-full rounded-[2rem] bg-[hsl(var(--brand-blue))] p-4 text-white sm:p-5">
      <p className="px-2 pb-3 pt-1 font-display text-lg font-semibold">Contract template</p>
      <div className="rounded-[1.6rem] bg-[hsl(var(--brand-purple))] p-4 sm:p-5">
        <p className="px-1 pb-3 font-display text-lg font-semibold">Collection, owned by its creator</p>
        <div className="rounded-[1.3rem] bg-[hsl(var(--brand-maeve))] p-4 sm:p-5">
          <p className="px-1 pb-3 font-display text-lg font-semibold">Assets</p>
          <div aria-hidden className="grid grid-cols-6 gap-2">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} className="aspect-square rounded-lg bg-white/25" />
            ))}
          </div>
          <p className="mt-4 flex flex-wrap gap-1.5">
            {["List", "Buy", "Transfer", "Claim", "Redeem"].map((action) => (
              <span key={action} className="rounded-full bg-[hsl(var(--brand-rose))] px-3 py-1 text-sm font-semibold">
                {action}
              </span>
            ))}
          </p>
        </div>
      </div>
    </figure>
  );
}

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
