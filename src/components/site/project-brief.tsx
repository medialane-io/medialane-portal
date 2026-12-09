"use client";

import { useId, useState, type ReactNode } from "react";
import { briefLink, type ProjectBrief as Brief } from "@/lib/project-brief";
import { CONTACT_EMAIL } from "@/lib/site";
import { CONTROL, TextLink } from "./content";

const NEEDS = ["Tokenization", "IP protection", "Content licensing", "Data for AI training", "Monetization", "Data Tokenization", "IP Ticketing", "Certificate Emission", "API integration", "Partnership"];

function BriefField({ label, wide, children }: { label: string; wide?: boolean; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div className={`space-y-2 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-[0.9375rem] font-medium text-foreground">
        {label}
      </label>
      {children(id)}
    </div>
  );
}

export function ProjectBrief() {
  const [brief, setBrief] = useState<Brief>({ need: "", size: "", date: "", details: "" });
  const set = (field: keyof Brief) => (event: { target: { value: string } }) => setBrief((current) => ({ ...current, [field]: event.target.value }));

  return (
    <div className="grid gap-6 rounded-3xl bg-foreground/[0.04] p-6 sm:grid-cols-2 sm:p-10">
      <BriefField label="What you need" wide>
        {(id) => (
          <select id={id} value={brief.need} onChange={set("need")} className={CONTROL}>
            <option value="" className="bg-background">
              Not sure yet
            </option>
            {NEEDS.map((need) => (
              <option key={need} value={need} className="bg-background">
                {need}
              </option>
            ))}
          </select>
        )}
      </BriefField>
      <BriefField label="Size">{(id) => <input id={id} value={brief.size} onChange={set("size")} maxLength={100} placeholder="300 tickets" className={CONTROL} />}</BriefField>
      <BriefField label="Date">{(id) => <input id={id} value={brief.date} onChange={set("date")} maxLength={100} placeholder="March 2027" className={CONTROL} />}</BriefField>
      <BriefField label="About the project" wide>
        {(id) => (
          <textarea
            id={id}
            value={brief.details}
            onChange={set("details")}
            rows={5}
            maxLength={1200}
            placeholder="What you would like to do, and the countries where your organization and audience are"
            className={`${CONTROL} h-auto py-3`}
          />
        )}
      </BriefField>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-[0.9375rem] sm:col-span-2">
        <a href={briefLink(brief)} className="rounded-full bg-foreground px-6 py-3 font-medium text-background transition-opacity hover:opacity-85">
          Write the message
        </a>
        <p className="text-foreground/70">
          You can also write to{" "}
          <TextLink href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-foreground">
            {CONTACT_EMAIL}
          </TextLink>
        </p>
      </div>
    </div>
  );
}
