/* Visuals that belong to the Content licensing page only. */

const SHEET: { term: string; options: string[]; selected: number }[] = [
  { term: "Commercial use", options: ["Yes", "No"], selected: 0 },
  { term: "Adaptations", options: ["Allowed", "Share-Alike", "Not allowed"], selected: 1 },
  { term: "Credit", options: ["Required", "Not required"], selected: 0 },
  { term: "Territory", options: ["Worldwide", "By region"], selected: 0 },
  { term: "AI policy", options: ["Allowed", "Training Only", "Not Allowed"], selected: 0 },
];

/** A term sheet: every license term with its options, the default license selected. */
export function TermSheet() {
  return (
    <figure aria-label="License terms and their options" className="w-full max-w-[37rem] rounded-[1.75rem] bg-background p-7 shadow-[0_30px_80px_-40px_hsl(var(--brand-purple)/0.6)] sm:p-9">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-display text-2xl font-semibold text-foreground">License terms</p>
        <p className="text-sm text-foreground/55">Default: Creative Commons Attribution-ShareAlike (CC BY-SA)</p>
      </div>
      <dl className="mt-7 space-y-5">
        {SHEET.map((row) => (
          <div key={row.term} className="grid gap-2 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-center sm:gap-4">
            <dt className="text-[0.9375rem] font-medium text-foreground">{row.term}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {row.options.map((option, index) => (
                <span
                  key={option}
                  aria-current={index === row.selected ? "true" : undefined}
                  className={`rounded-full px-3 py-1 text-[0.8125rem] font-semibold ${
                    index === row.selected ? "bg-[hsl(var(--brand-purple))] text-white" : "bg-foreground/[0.05] text-foreground/45"
                  }`}
                >
                  {option}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-7 rounded-2xl bg-[hsl(var(--brand-purple)/0.08)] px-4 py-3 text-sm text-foreground/75">Royalty on every resale, set by the owner.</p>
    </figure>
  );
}
