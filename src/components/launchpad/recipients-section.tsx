"use client";

import { Check } from "lucide-react";
import { Textarea } from "@medialane/ui/textarea";
import { recipientRows, repeatsIn } from "@/lib/launchpad/ticketing/event";

export function RecipientsSection({
  heading = "Recipients",
  note,
  value,
  onChange,
  problem,
  disabled,
}: {
  heading?: string;
  note?: string;
  value: string;
  onChange: (value: string) => void;
  problem?: string | null;
  disabled: boolean;
}) {
  const rows = recipientRows(value);
  const repeats = repeatsIn(value);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-lg font-semibold">{heading}</h2>
        <p className="text-muted-foreground">
          {rows.length.toLocaleString()} {rows.length === 1 ? "recipient" : "recipients"}
          {repeats > 0 ? `, ${repeats} repeated` : ""}
        </p>
      </div>

      {note ? <p className="text-muted-foreground">{note}</p> : null}

      <Textarea
        aria-label="Recipients"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={"Paste a list, or type one address per line\nana@company.com\nbruno@company.com"}
        rows={6}
        className="font-mono"
        disabled={disabled}
      />

      {problem ? <p className="text-destructive">{problem}</p> : null}

      {rows.length > 0 ? (
        <ul className="max-h-96 divide-y divide-border overflow-y-auto rounded-xl bg-muted/40 px-4">
          {rows.map((row) => (
            <li key={row.value} className="flex items-center justify-between gap-4 py-2.5">
              <span className="truncate">{row.value}</span>
              {row.valid ? <Check className="h-4 w-4 shrink-0 text-primary" /> : <span className="shrink-0 text-destructive">not an email</span>}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
