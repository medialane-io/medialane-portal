import type { Metadata } from "next";
import { ContentPage, PageIntro, PhotoLinks, Questions, Stacked } from "@/components/site/content";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { startingCost } from "@/lib/launchpad/example";
import { livePricing } from "@/lib/live-data";
import { questions } from "@/lib/questions";
import { SERVICES, photoLinks } from "@/lib/services-content";
import { RunsList } from "@/components/launchpad/runs-list";

const title = "Launchpad";
const description =
  "Register a catalog, or send tickets and certificates to a list of people. Progress is saved, so you can continue later.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Launchpad" }),
};

const SERVICE_PAGES = ["data-tokenization", "tickets", "certificates"] as const;

export default async function LaunchpadPage() {
  const rules = (await livePricing())?.pricing.rules ?? [];
  const services = SERVICE_PAGES.map((slug) => {
    const { title, summary, image, launchpad, estimate } = SERVICES[slug];
    return { title, description: summary, image, href: launchpad!, note: startingCost(estimate!, rules) };
  });

  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/business.webp" primary={{ label: "See the services", href: "#services" }} secondary={{ label: "Pricing", href: "/pricing" }} />
      <RunsList />
      <Stacked id="services" title="Start a run" description="Each service shows its steps and lets you estimate the cost before you sign in.">
        <PhotoLinks items={services} columns={3} />
      </Stacked>
      <Stacked title="On medialane.io" description="These are created on medialane.io, where they can be sold to an audience.">
        <PhotoLinks items={photoLinks(["nfteditions", "club", "sponsorship"])} columns={3} />
      </Stacked>
      <Questions items={questions("cost", "unusedCredits", "pause", "recipientWallets", "approval")} />
    </ContentPage>
  );
}
