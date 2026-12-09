import type { Metadata } from "next";
import { ContentPage, PageIntro, Split, Stacked, Table, Text, TextLink } from "@/components/site/content";
import { RunsList } from "@/components/launchpad/runs-list";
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

export default async function LaunchpadPage() {
  const rules = (await livePricing())?.pricing.rules ?? [];
  const rows = Object.values(LAUNCHPAD_ABOUT).map((about) => [
    <TextLink key="name" href={about.service.href}>
      {about.service.label}
    </TextLink>,
    about.provide,
    about.created,
    startingCost(about.estimate, rules) ?? "Shown before payment",
  ]);

  return (
    <ContentPage>
      <PageIntro title={title} description={description} />
      <RunsList />
      <Stacked title="Services on the portal">
        <Table head={["Service", "You provide", "What is created", "Cost"]} rows={rows} />
      </Stacked>
      <Split title="Recipients">
        <Text>
          <p>Recipients who have no wallet get one along with their ticket or certificate.</p>
        </Text>
      </Split>
      <Split title="Cost and progress">
        <Text>
          <p>
            The cost appears in credits before payment, and the <TextLink href="/pricing">pricing</TextLink> lists each action. Progress is saved, so a service
            can be paused and resumed, and more items or recipients can be added to the same collection later.
          </p>
        </Text>
      </Split>
      <Split title="Collections">
        <Text>
          <p>Each collection is a contract owned by its creator, and anyone can create one.</p>
        </Text>
      </Split>
      <Split title="Launchpad on medialane.io">
        <Text>
          <p>
            The Launchpad on <TextLink href={CONSUMER_APP_URL}>medialane.io</TextLink> offers single works, limited editions, remixes, collections, drops, coins,
            POP certificates, tickets, clubs and sponsorship.
          </p>
        </Text>
      </Split>
    </ContentPage>
  );
}
