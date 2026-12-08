"use client";

import { useId, useState } from "react";
import { MAX_RUN_SIZE, estimateRun, type EstimateService } from "@/lib/launchpad/estimate";
import { runSizeProblem } from "@/lib/launchpad/run-size";
import { creditsLabel, type PricingRule } from "@/lib/pricing-groups";
import { Facts } from "./content";

const SERVICES: { value: EstimateService; label: string; unit: string }[] = [
  { value: "tickets", label: "IP Ticketing", unit: "Recipients" },
  { value: "certificates", label: "Certificate Emission", unit: "Recipients" },
  { value: "data-tokenization", label: "Data Tokenization", unit: "Items" },
];

const CONTROL = "h-12 w-full rounded-xl border border-foreground/15 bg-transparent px-4 text-base text-foreground";

function NumberField({ label, value, max, onChange }: { label: string; value: string; max: number; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-[0.9375rem] font-medium text-foreground">
        {label}
      </label>
      <input id={id} type="number" inputMode="numeric" min={0} max={max} value={value} onChange={(e) => onChange(e.target.value)} className={CONTROL} />
    </div>
  );
}

const wholeNumber = (value: string) => (/^\d+$/.test(value.trim()) ? Number(value) : NaN);

export function CostCalculator({ rules, service: fixed }: { rules: PricingRule[]; service?: EstimateService }) {
  const serviceId = useId();
  const [service, setService] = useState<EstimateService>(fixed ?? "tickets");
  const [size, setSize] = useState("100");
  const [catalogRecipients, setCatalogRecipients] = useState("");
  const [wallets, setWallets] = useState<string | null>(null);
  const [newCollection, setNewCollection] = useState(true);

  const { unit } = SERVICES.find((option) => option.value === service)!;
  const catalog = service === "data-tokenization";
  const count = wholeNumber(size);
  const inRange = count >= 1 && count <= MAX_RUN_SIZE;
  const recipients = catalog ? wholeNumber(catalogRecipients) || 0 : count;
  const newWallets = wallets === null ? recipients : Math.min(recipients, wholeNumber(wallets) || 0);
  const sizeProblem = !inRange
    ? "A run can have 1 to 500. Larger lists can be split into several runs."
    : catalog
      ? runSizeProblem(count, recipients)
      : null;
  const estimate = sizeProblem ? null : estimateRun(rules, { service, count, recipients, newCollection, newWallets });

  return (
    <div className="grid gap-10 rounded-3xl bg-foreground/[0.04] p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-6">
        {fixed ? null : (
          <div className="space-y-2">
            <label htmlFor={serviceId} className="text-[0.9375rem] font-medium text-foreground">
              Service
            </label>
            <select id={serviceId} value={service} onChange={(e) => setService(e.target.value as EstimateService)} className={CONTROL}>
              {SERVICES.map((option) => (
                <option key={option.value} value={option.value} className="bg-background">
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}
        <NumberField label={unit} value={size} max={MAX_RUN_SIZE} onChange={setSize} />
        {catalog ? <NumberField label="Recipients (optional)" value={catalogRecipients} max={MAX_RUN_SIZE} onChange={setCatalogRecipients} /> : null}
        {!catalog || recipients > 0 ? (
          <NumberField
            label="Recipients who need a wallet"
            value={wallets ?? (catalog ? catalogRecipients : size)}
            max={inRange ? recipients : MAX_RUN_SIZE}
            onChange={setWallets}
          />
        ) : null}
        <label className="flex items-center gap-3 text-[0.9375rem] text-foreground">
          <input type="checkbox" checked={newCollection} onChange={(e) => setNewCollection(e.target.checked)} className="h-5 w-5 accent-primary" />
          Create a new collection
        </label>
      </div>

      <div aria-live="polite" className="space-y-6">
        {estimate ? (
          <>
            <div className="space-y-1">
              <p className="text-[0.9375rem] text-foreground/70">Estimated total</p>
              <p data-testid="estimate-total" className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                {creditsLabel(estimate.total)} (${(estimate.total / 100).toFixed(2)})
              </p>
            </div>
            <Facts rows={estimate.lines.map((line) => ({ label: line.label, value: line.credits.toLocaleString("en-US") }))} />
            <p className="text-sm text-foreground/70">The Launchpad shows the final total before you pay.</p>
          </>
        ) : (
          <p className="text-foreground/70">
            {sizeProblem ?? "Prices are unavailable right now. Please try again in a moment."}
          </p>
        )}
      </div>
    </div>
  );
}
