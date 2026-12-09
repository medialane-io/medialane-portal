import type { Metadata } from "next";
import { Heading, TextLink } from "@/components/site/content";
import { RunsList } from "@/components/launchpad/runs-list";
import { DotList, ImageCard, LeftHeader, Page, Wide } from "@/components/site/visuals";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { startingCost } from "@/lib/launchpad/example";
import { livePricing } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Launchpad";
const description = "The portal's Launchpad offers three services that work from a catalog or a list of recipients. Every Launchpad action is also available through the API.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Launchpad" }),
};

const IMAGES = {
  dataTokenization: "/img/registration.webp",
  ticketing: "/img/tickets.webp",
  certificates: "/img/certificates.webp",
} satisfies Record<keyof typeof LAUNCHPAD_ABOUT, string>;

const NOTES = [
  { title: "Recipients", description: "Recipients who have no wallet get one along with their ticket or certificate.", hue: "maeve" as const },
  {
    title: "Cost and progress",
    description: (
      <>
        The cost appears in credits before payment, and the <TextLink href="/pricing">pricing</TextLink> lists each action. Progress is saved, so a service can
        be paused and resumed, and more items or recipients can be added to the same collection later.
      </>
    ),
    hue: "orange" as const,
  },
  { title: "Collections", description: "Each collection is a contract owned by its creator, and anyone can create one.", hue: "blue" as const },
  {
    title: "Launchpad on medialane.io",
    description: (
      <>
        The Launchpad on <TextLink href={CONSUMER_APP_URL}>medialane.io</TextLink> offers single works, limited editions, remixes, collections, drops, coins, POP
        certificates, tickets, clubs and sponsorship.
      </>
    ),
    hue: "purple" as const,
  },
];

export default async function LaunchpadPage() {
  const rules = (await livePricing())?.pricing.rules ?? [];

  return (
    <Page>
      <LeftHeader title={title} description={description} />
      <Wide className="space-y-16">
        <RunsList />
        <div className="grid gap-5 lg:grid-cols-3">
          {(Object.keys(LAUNCHPAD_ABOUT) as (keyof typeof LAUNCHPAD_ABOUT)[]).map((key) => {
            const about = LAUNCHPAD_ABOUT[key];
            return (
              <ImageCard
                key={key}
                image={IMAGES[key]}
                title={about.service.label}
                href={about.service.href}
                description={
                  <div className="space-y-4">
                    <p>{about.description}</p>
                    <dl className="space-y-3">
                      {[
                        { label: "You provide", value: about.provide },
                        { label: "Created", value: about.created },
                        { label: "Cost", value: startingCost(about.estimate, rules) ?? "Shown before payment" },
                      ].map((row) => (
                        <div key={row.label} className="border-t border-foreground/10 pt-3">
                          <dt className="text-sm text-foreground/60">{row.label}</dt>
                          <dd className="font-medium text-foreground">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                }
              />
            );
          })}
        </div>
      </Wide>
      <Wide>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
          <Heading title="Running a service" />
          <DotList items={NOTES} />
        </div>
      </Wide>
    </Page>
  );
}
