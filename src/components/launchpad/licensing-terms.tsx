"use client";

import { useState } from "react";
import { CollapsibleSection } from "@medialane/ui";
import { AI_POLICIES, GEOGRAPHIC_SCOPES, LICENSE_TYPES } from "@medialane/ui/data/ip";
import { ShieldCheck } from "lucide-react";
import { Input } from "@medialane/ui/input";
import { Choice, Field } from "@/components/launchpad/form-fields";
import { withPreset, type SaleTerms, type Terms } from "@/lib/launchpad/terms";

const MAX_ROYALTY = 50;

const hasRoyalty = (terms: Terms | SaleTerms): terms is SaleTerms => "royalty" in terms;

export function LicensingTerms<T extends Terms>({
  terms,
  onChange,
  note,
  disabled,
}: {
  terms: T;
  onChange: (update: (terms: T) => T) => void;
  note: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <CollapsibleSection
      open={open}
      onOpenChange={setOpen}
      icon={<ShieldCheck className="h-4 w-4 text-primary" />}
      label="Licensing terms"
      hint={`${LICENSE_TYPES.find((l) => l.value === terms.licenseType)?.label ?? terms.licenseType}, AI ${terms.aiPolicy.toLowerCase()}`}
    >
      <p className="text-sm text-muted-foreground">{note}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="License">
          <Choice
            value={terms.licenseType}
            options={LICENSE_TYPES.map((l) => ({ value: l.value, label: l.label }))}
            onChange={(v) => onChange((t) => withPreset(t, v))}
            disabled={disabled}
          />
        </Field>
        <Field label="AI and data mining">
          <Choice value={terms.aiPolicy} options={AI_POLICIES} onChange={(v) => onChange((t) => ({ ...t, aiPolicy: v as T["aiPolicy"] }))} disabled={disabled} />
        </Field>
        <Field label="Territory">
          <Choice value={terms.territory} options={GEOGRAPHIC_SCOPES} onChange={(v) => onChange((t) => ({ ...t, territory: v }))} disabled={disabled} />
        </Field>
        {hasRoyalty(terms) ? (
          <Field label="Resale royalty %">
            <Input
              type="number"
              min={0}
              max={MAX_ROYALTY}
              value={terms.royalty}
              onChange={(e) => {
                const royalty = Math.min(MAX_ROYALTY, Math.max(0, Number(e.target.value) || 0));
                onChange((t) => ({ ...t, royalty }));
              }}
              disabled={disabled}
            />
          </Field>
        ) : null}
      </div>
    </CollapsibleSection>
  );
}
