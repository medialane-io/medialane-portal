import type { Metadata } from "next";
import Image from "next/image";
import { Heading, TextLink } from "@/components/site/content";
import { RunsList } from "@/components/launchpad/runs-list";
import { LeftHeader, NextStep, Page, Wide } from "@/components/site/visuals";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Launchpad";
const description =
  "Tools for creating digital assets at volume: whole catalogs and datasets, event tickets and certificates, from one portal account and without writing code.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Launchpad" }),
};

const OPERATION = [
  { title: "Recipients without a wallet", text: "Recipients who have no wallet get one automatically, along with their ticket or certificate." },
  {
    title: "Pause and resume",
    text: "Progress is saved, so a service can be paused and resumed, and more items or recipients added to the same collection later.",
  },
  { title: "Owned collections", text: "Each collection is a smart contract owned by its creator, not by Medialane." },
];

const KEYS = Object.keys(LAUNCHPAD_ABOUT) as (keyof typeof LAUNCHPAD_ABOUT)[];

export default function LaunchpadPage() {
  return (
    <Page>
      <LeftHeader title={title} description={description} />

      <Wide>
        <RunsList />
      </Wide>

      <Wide>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <p className="text-balance font-display text-[1.6rem] font-medium leading-snug text-foreground sm:text-[2rem]">
            Creating one digital asset is simple. Creating thousands, or sending one to every attendee of an event, is a project.
          </p>
          <div className="space-y-4 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
            <p>The Launchpad turns that project into a guided process: upload the material, set the terms once, review, and approve.</p>
            <p>
              Every asset belongs to its owner or its recipients, never to Medialane. Each one carries its own permanent record, and the work is paid with
              credits, with the total shown before anything is created.
            </p>
          </div>
        </div>
      </Wide>

      <Wide className="space-y-14">
        <Heading title="Launchpad services" />
        <div className="space-y-16 lg:space-y-24">
          {KEYS.map((key, index) => {
            const about = LAUNCHPAD_ABOUT[key];
            return (
              <article key={key} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image src={about.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-[1.9rem] font-semibold leading-tight text-foreground sm:text-[2.25rem]">
                    <TextLink href={about.service.href}>{about.service.label}</TextLink>
                  </h3>
                  <p className="mt-3 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">{about.description}</p>
                  <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {[
                      { label: "For", value: about.audience },
                      { label: "Example", value: about.example },
                      { label: "Input", value: about.provide },
                      { label: "Result", value: about.created },
                    ].map((row) => (
                      <div key={row.label}>
                        <dt className="font-display text-base font-semibold text-[hsl(var(--brand-blue))]">{row.label}</dt>
                        <dd className="mt-1 text-[0.9375rem] leading-relaxed text-foreground/75">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Operation">
          Prices per action are listed on <TextLink href="/pricing">Pricing</TextLink>.
        </Heading>
        <dl className="grid gap-x-14 gap-y-8 md:grid-cols-3">
          {OPERATION.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-xl font-semibold text-[hsl(var(--brand-maeve))]">{item.title}</dt>
              <dd className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <NextStep
        title="Plan a launch with the team"
        description="Catalogs, events and programs of any size. The team can help prepare the material and choose the right service."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Register a catalog", href: LAUNCHPAD_ABOUT.dataTokenization.service.href },
        ]}
      />
    </Page>
  );
}
