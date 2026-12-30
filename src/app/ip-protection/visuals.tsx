import { BadgeCheck } from "lucide-react";

/* Visuals that belong to the IP protection page only. */

const EVIDENCE: { label: string; value: string }[] = [
  { label: "Author", value: "The registering account" },
  { label: "Registered", value: "The date of registration" },
  { label: "Work", value: "The title and the registered file" },
  { label: "Terms", value: "License and AI policy" },
];

/** A certificate of authorship: what a registration records, set like a formal document. */
export function AuthorshipCertificate() {
  return (
    <figure
      aria-label="What a registration records"
      className="relative w-full max-w-[32rem] overflow-hidden rounded-[1.75rem] bg-background p-8 shadow-[0_30px_80px_-40px_hsl(var(--brand-rose)/0.55)] sm:p-10"
    >
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.25rem] border-2 border-[hsl(var(--brand-rose)/0.18)]" />
      <div className="relative">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-semibold leading-tight text-foreground">Record of authorship</p>
            <p className="mt-1 text-sm text-foreground/60">Issued at registration, open to the public</p>
          </div>
          <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[hsl(var(--brand-rose))] text-white ring-4 ring-[hsl(var(--brand-rose)/0.2)] ring-offset-4 ring-offset-background">
            <BadgeCheck className="h-8 w-8" strokeWidth={1.8} />
          </span>
        </div>
        <dl className="mt-8 space-y-5">
          {EVIDENCE.map((row) => (
            <div key={row.label}>
              <dt className="text-sm text-foreground/55">{row.label}</dt>
              <dd className="mt-0.5 font-medium text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div aria-hidden className="mt-8 flex gap-1.5">
          {Array.from({ length: 28 }, (_, index) => (
            <span key={index} className="h-6 flex-1 rounded-sm bg-[hsl(var(--brand-rose))]" style={{ opacity: 0.15 + ((index * 37) % 10) / 12 }} />
          ))}
        </div>
      </div>
    </figure>
  );
}

const MILESTONES: { year: string; text: string }[] = [
  { year: "1886", text: "Ten countries sign the Berne Convention in Bern, Switzerland." },
  { year: "1908", text: "The Berlin revision makes protection automatic." },
  { year: "1967", text: "WIPO is founded and later takes over administration of the Convention." },
  { year: "1971", text: "The Paris Act sets the text most members apply today." },
  { year: "1996", text: "The WIPO Copyright Treaty extends the Convention to software, databases and the digital environment." },
];

/** The Convention's history as a horizontal timeline of real dates. */
export function BerneTimeline() {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
      {MILESTONES.map((milestone) => (
        <li key={milestone.year} className="relative lg:pt-8">
          <span aria-hidden className="absolute left-0 right-0 top-[0.4rem] hidden h-1 rounded-full bg-[hsl(var(--brand-rose)/0.25)] lg:block" />
          <span aria-hidden className="absolute left-0 top-0 hidden h-[1.125rem] w-[1.125rem] rounded-full bg-[hsl(var(--brand-rose))] lg:block" />
          <p className="font-display text-3xl font-semibold text-[hsl(var(--brand-rose))]">{milestone.year}</p>
          <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{milestone.text}</p>
        </li>
      ))}
    </ol>
  );
}
