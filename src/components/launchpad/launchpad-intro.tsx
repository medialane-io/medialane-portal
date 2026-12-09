"use client";

import { CostCalculator } from "@/components/site/cost-calculator";
import { ContentPage, MoreLink, PageIntro, Split, Stacked, Steps } from "@/components/site/content";
import { MissingKeyNotice, useMissingKey } from "@/components/wallet/missing-key-notice";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import type { PricingRule } from "@/lib/pricing-groups";
import { CatalogTemplateButton } from "./catalog-template";

const CATALOG_COLUMNS = [
  { title: "name", description: "The item's title." },
  { title: "ip_type", description: "The type of work, such as Photography, Audio or Documents." },
  { title: "file", description: "The name of the item's file." },
  { title: "image", description: "The name of a cover image, for items that are not images." },
];

export function LaunchpadIntro({ about: key, rules, returnTo }: { about: keyof typeof LAUNCHPAD_ABOUT; rules: PricingRule[]; returnTo?: string }) {
  const about = LAUNCHPAD_ABOUT[key];
  const missingKey = useMissingKey();
  const back = returnTo ?? about.service.href;

  return (
    <ContentPage>
      <div className="space-y-8">
        <PageIntro title={about.service.label} description={about.description} />
        {missingKey ? <MissingKeyNotice returnTo={back} /> : <MoreLink label="Sign in to use this service" href={`/connect?redirect_url=${encodeURIComponent(back)}`} />}
      </div>
      <Stacked title="Steps">
        <Steps steps={about.steps} />
      </Stacked>
      {about.estimate === "data-tokenization" ? (
        <Split title="Prepare your catalog" description="The catalog is a CSV file with one row per item. Other columns, such as Author, are recorded as details of the item.">
          <dl className="mb-6 space-y-3 text-[0.9375rem]">
            {CATALOG_COLUMNS.map((column) => (
              <div key={column.title} className="grid grid-cols-[6rem_1fr] gap-4">
                <dt className="font-medium text-foreground">{column.title}</dt>
                <dd className="text-foreground/70">{column.description}</dd>
              </div>
            ))}
          </dl>
          <CatalogTemplateButton />
        </Split>
      ) : null}
      {rules.length > 0 ? (
        <Stacked title="Cost estimate">
          <CostCalculator rules={rules} service={about.estimate} />
        </Stacked>
      ) : null}
    </ContentPage>
  );
}
