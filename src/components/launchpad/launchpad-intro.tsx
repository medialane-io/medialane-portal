"use client";

import { Heading, MoreLink } from "@/components/site/content";
import { MediaHeader, Page, Steps, Wide } from "@/components/site/visuals";
import { MissingKeyNotice, useMissingKey } from "@/components/wallet/missing-key-notice";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { CatalogTemplateButton } from "./catalog-template";

const CATALOG_COLUMNS = [
  { title: "name", description: "The item's title." },
  { title: "ip_type", description: "The type of work, such as Photography, Audio or Documents." },
  { title: "file", description: "The name of the item's file." },
  { title: "image", description: "The name of a cover image, for audio, documents and other files." },
];

export function LaunchpadIntro({ about: key, returnTo }: { about: keyof typeof LAUNCHPAD_ABOUT; returnTo?: string }) {
  const about = LAUNCHPAD_ABOUT[key];
  const missingKey = useMissingKey();
  const back = returnTo ?? about.service.href;

  return (
    <Page>
      <MediaHeader image={about.image} title={about.service.label} description={about.description}>
        {missingKey ? (
          <div className="[&>div]:mt-0 [&>div]:items-start [&_div]:justify-start [&_p]:text-left">
            <MissingKeyNotice returnTo={back} />
          </div>
        ) : (
          <MoreLink label="Sign in to use this service" href={`/connect?redirect_url=${encodeURIComponent(back)}`} />
        )}
      </MediaHeader>
      <Wide className="space-y-10">
        <Heading title={about.stepsTitle} />
        <Steps steps={about.steps} />
      </Wide>
      {about.estimate === "data-tokenization" ? (
        <Wide>
          <section className="surface grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-20">
            <Heading title="Prepare the catalog">
              The catalog is a CSV file with one row per item. Other columns, such as Author, are recorded as details of the item.
            </Heading>
            <div>
              <dl className="mb-6 space-y-3 text-[0.9375rem]">
                {CATALOG_COLUMNS.map((column) => (
                  <div key={column.title} className="grid grid-cols-[6rem_1fr] gap-4 border-t border-border pt-3">
                    <dt className="font-medium text-foreground">{column.title}</dt>
                    <dd className="text-foreground/70">{column.description}</dd>
                  </div>
                ))}
              </dl>
              <CatalogTemplateButton />
            </div>
          </section>
        </Wide>
      ) : null}
    </Page>
  );
}
