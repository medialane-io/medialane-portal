/* Visuals that belong to the Data for AI training page only. */

const POLICY_TONES = ["bg-[hsl(var(--brand-blue))]", "bg-[hsl(var(--brand-purple))]", "bg-[hsl(var(--brand-rose))]"] as const;
const LEGEND = ["Allowed", "Training Only", "Not Allowed"] as const;

/** A deterministic policy for item i, so the grid renders the same on server and client. */
function policyOf(index: number): 0 | 1 | 2 {
  const value = (index * 7919 + 104729) % 13;
  return value < 6 ? 0 : value < 10 ? 1 : 2;
}

/** A dataset as a grid of items, each square coloured by its own AI policy. */
export function DatasetGrid() {
  const items = Array.from({ length: 140 }, (_, index) => policyOf(index));
  return (
    <figure aria-label="A dataset where every item carries its own AI policy" className="w-full max-w-[34rem] rounded-[1.75rem] bg-background p-7 shadow-[0_30px_80px_-40px_hsl(var(--brand-purple)/0.55)] sm:p-9">
      <p className="font-display text-2xl font-semibold text-foreground">One dataset, item by item</p>
      <p className="mt-1 text-sm text-foreground/55">Each square is one registered item with its own policy</p>
      <div aria-hidden className="mt-7 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5">
        {items.map((policy, index) => (
          <span key={index} className={`aspect-square rounded-[0.3rem] ${POLICY_TONES[policy]}`} />
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/75">
        {LEGEND.map((label, index) => (
          <li key={label} className="flex items-center gap-2">
            <span aria-hidden className={`h-3 w-3 rounded-full ${POLICY_TONES[index]}`} />
            {label}
          </li>
        ))}
      </ul>
    </figure>
  );
}

const SPECTRUM: { name: string; tone: string; meaning: string; suits: string }[] = [
  {
    name: "Allowed",
    tone: "bg-[hsl(var(--brand-blue))]",
    meaning: "AI systems may use the work, for training and any other AI purpose, within the terms of its license.",
    suits: "Open archives, public datasets, works released for reuse.",
  },
  {
    name: "Training Only",
    tone: "bg-[hsl(var(--brand-purple))]",
    meaning: "The work may train AI models, and serve no other AI use, such as being reproduced in generated output.",
    suits: "Catalogs licensed to model builders under agreed terms.",
  },
  {
    name: "Not Allowed",
    tone: "bg-[hsl(var(--brand-rose))]",
    meaning: "AI systems may not use the work. The refusal is on public record from the moment the work is registered.",
    suits: "Premium content, unreleased work, sensitive material.",
  },
];

/** The three policies as one spectrum, from open to closed. */
export function PolicySpectrum() {
  return (
    <div>
      <div aria-hidden className="flex h-4 overflow-hidden rounded-full">
        {SPECTRUM.map((policy) => (
          <span key={policy.name} className={`flex-1 ${policy.tone}`} />
        ))}
      </div>
      <div aria-hidden className="mt-2 flex justify-between text-sm text-foreground/50">
        <span>Open</span>
        <span>Closed</span>
      </div>
      <dl className="mt-8 grid gap-10 md:grid-cols-3">
        {SPECTRUM.map((policy) => (
          <div key={policy.name}>
            <dt>
              <span className={`inline-block rounded-full px-4 py-1.5 font-display text-[0.975rem] font-semibold text-white ${policy.tone}`}>{policy.name}</span>
            </dt>
            <dd className="mt-4 space-y-3">
              <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/80">{policy.meaning}</p>
              <p className="text-pretty text-sm leading-relaxed text-foreground/55">Suits {policy.suits.charAt(0).toLowerCase() + policy.suits.slice(1)}</p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
