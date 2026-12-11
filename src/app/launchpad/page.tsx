import type { Metadata } from "next";
import { Building2, Layers, PauseCircle, UserPlus } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { RunsList } from "@/components/launchpad/runs-list";
import { Actions, IconCard, ImageCard, LeftHeader, NextStep, Page, PlainTerms, Wide } from "@/components/site/visuals";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Launchpad";
const description =
  "Tools for organizations that create digital assets at volume: whole catalogs and datasets, event tickets and certificates, from one portal account and without writing code.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Launchpad" }),
};

const KEYS = Object.keys(LAUNCHPAD_ABOUT) as (keyof typeof LAUNCHPAD_ABOUT)[];

export default function LaunchpadPage() {
  return (
    <Page>
      <LeftHeader title={title} description={description}>
        <Actions
          items={[
            { label: "Register a catalog", href: LAUNCHPAD_ABOUT.dataTokenization.service.href },
            { label: "Contact the team", href: "/contact" },
          ]}
        />
      </LeftHeader>

      <Wide>
        <RunsList />
      </Wide>

      <PlainTerms title="What the Launchpad does">
        <p>
          Creating one digital asset is simple. Creating thousands, or sending one to every attendee of an event, is a project. The Launchpad turns that
          project into a guided process: upload the material, set the terms once, review, and approve.
        </p>
        <p>
          <strong>Every asset belongs to the organization or to its recipients, never to Medialane.</strong> Each one carries its own permanent record, and
          the work is paid with credits, with the total shown before anything is created.
        </p>
      </PlainTerms>

      <Wide className="space-y-10">
        <Heading title="Three services" />
        <div className="grid gap-5 lg:grid-cols-3">
          {KEYS.map((key) => {
            const about = LAUNCHPAD_ABOUT[key];
            return (
              <ImageCard
                key={key}
                image={about.image}
                title={about.service.label}
                href={about.service.href}
                description={
                  <div className="space-y-5">
                    <p>{about.description}</p>
                    <dl className="space-y-4">
                      {[
                        { label: "For", value: about.audience },
                        { label: "Example", value: about.example },
                        { label: "Input", value: about.provide },
                        { label: "Result", value: about.created },
                      ].map((row) => (
                        <div key={row.label}>
                          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[hsl(var(--brand-blue))]">{row.label}</dt>
                          <dd className="mt-1 text-[0.9375rem] leading-relaxed text-foreground/80">{row.value}</dd>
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

      <Wide className="space-y-10">
        <Heading title="Running a service" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconCard
            icon={UserPlus}
            hue="maeve"
            title="Recipients without a wallet"
            description="Recipients who have no wallet get one automatically, along with their ticket or certificate."
          />
          <IconCard
            icon={PauseCircle}
            hue="orange"
            title="Pause and resume"
            description="Progress is saved, so a service can be paused and resumed, and more items or recipients added to the same collection later."
          />
          <IconCard
            icon={Building2}
            hue="blue"
            title="Owned collections"
            description="Each collection is a smart contract owned by the organization that created it, not by Medialane."
          />
          <IconCard
            icon={Layers}
            hue="purple"
            title="More on medialane.io"
            href={CONSUMER_APP_URL}
            description="Single works, limited editions, remixes, drops, coins, clubs and sponsorship are created on medialane.io."
          />
        </div>
        <p className="text-[0.9375rem] text-foreground/65">
          Prices per action are listed on <TextLink href="/pricing">Pricing</TextLink>.
        </p>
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
