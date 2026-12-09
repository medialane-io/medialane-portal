import Image from "next/image";
import { CONTROL, Facts, Heading, MoreLink } from "@/components/site/content";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import type { AssetRecord } from "@/lib/live-data";

const EXAMPLE_HREF = `/lookup?asset=${encodeURIComponent(EXAMPLE_ASSET.href)}`;

export function LookupForm({ link = "", problem }: { link?: string; problem?: string | null }) {
  return (
    <form action="/lookup" className="max-w-3xl space-y-4">
      <label htmlFor="asset" className="text-[0.9375rem] font-medium text-foreground">
        Asset link
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id="asset" name="asset" type="text" inputMode="url" required defaultValue={link} placeholder="https://medialane.io/asset/starknet/..." className={CONTROL} />
        <button type="submit" className="h-12 shrink-0 rounded-full bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-opacity hover:opacity-85">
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
