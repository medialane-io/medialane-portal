import Image from "next/image";
import { Check } from "lucide-react";
import { CONTROL, Facts, Heading, MoreLink } from "@/components/site/content";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import type { AssetRecord } from "@/lib/live-data";

const EXAMPLE_HREF = `/lookup?asset=${encodeURIComponent(EXAMPLE_ASSET.href)}`;

export function LookupForm({ link = "", problem }: { link?: string; problem?: string | null }) {
  return (
    <form action="/lookup" className="max-w-3xl space-y-4 [&_label]:block">
      <label htmlFor="asset" className="text-[0.9375rem] font-medium text-foreground">
        Asset link
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id="asset" name="asset" type="text" inputMode="url" required defaultValue={link} placeholder="https://medialane.io/asset/..." className={CONTROL} />
        <button type="submit" className="btn btn-primary h-12 shrink-0">
          Look up
        </button>
      </div>
      {problem ? (
        <p role="alert" className="text-destructive">
          {problem}
        </p>
      ) : null}
      {link ? null : <MoreLink label={`Look up ${EXAMPLE_ASSET.name}, a photograph`} href={EXAMPLE_HREF} />}
    </form>
  );
}

const READS = ["Creator and creation date", "License, commercial use and derivatives", "Attribution and territory", "AI policy"];

/** The lookup as a section of a page: what it reads on the left, the form on the right. */
export function RecordCheck() {
  return (
    <section aria-labelledby="record-check" className="scene-hero on-dark rounded-[2rem]">
      <div className="grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-14">
        <div>
          <h2 id="record-check" className="font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.4rem]">
            Check any record
          </h2>
          <p className="mt-4 max-w-md text-pretty text-[1.0625rem] leading-relaxed text-white/75">
            Paste the link of an asset on medialane.io. The lookup reads its record from the network, with no account needed, and shows:
          </p>
          <ul className="mt-6 space-y-2.5">
            {READS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[0.9375rem] text-white/90">
                <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.5rem] bg-background p-6 text-foreground sm:p-8">
          <LookupForm />
        </div>
      </div>
    </section>
  );
}

export function AssetRecordView({ record }: { record: AssetRecord }) {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-foreground/[0.06]">
        {record.image ? <Image src={record.image} alt={record.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" /> : null}
      </div>
      <div className="min-w-0 space-y-7 break-words">
        <Heading title={record.name}>{record.description}</Heading>
        <Facts rows={record.terms} />
        <MoreLink label="View this asset on medialane.io" href={record.href} />
      </div>
    </div>
  );
}
