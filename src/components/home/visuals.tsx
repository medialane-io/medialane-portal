/* Visuals that belong to the home page only. */

const FIELDS: { label: string; width: string }[] = [
  { label: "Title", width: "w-3/5" },
  { label: "File", width: "w-2/5" },
  { label: "Creator", width: "w-1/2" },
  { label: "Date", width: "w-1/3" },
  { label: "License", width: "w-2/3" },
  { label: "AI policy", width: "w-1/4" },
  { label: "Royalty", width: "w-1/5" },
];

/** An abstract record: the fields every registered work carries, without an example asset. */
export function RecordSpecimen() {
  return (
    <figure aria-label="The fields of a record" className="relative w-full max-w-[30rem]">
      <div aria-hidden className="absolute -right-3 -top-3 h-full w-full rotate-[3deg] rounded-[1.75rem] bg-[hsl(var(--brand-purple)/0.25)]" />
      <div className="relative rounded-[1.75rem] bg-background p-8 shadow-[0_30px_80px_-40px_hsl(var(--brand-purple)/0.6)]">
        <div className="flex items-center justify-between">
          <p className="font-display text-xl font-semibold text-foreground">Record</p>
          <span className="rounded-full bg-[hsl(var(--brand-purple))] px-3 py-1 text-xs font-semibold text-white">Written once</span>
        </div>
        <dl className="mt-7 space-y-4">
          {FIELDS.map((field) => (
            <div key={field.label} className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4">
              <dt className="text-sm font-medium text-foreground/70">{field.label}</dt>
              <dd aria-hidden className="h-3 rounded-full bg-foreground/[0.08]">
                <span className={`block h-3 rounded-full bg-[hsl(var(--brand-purple)/0.55)] ${field.width}`} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
}
