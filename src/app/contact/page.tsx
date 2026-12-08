import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, ReadMore, Rows, Stacked } from "@/components/site/content";
import { CONTACT_EMAIL, DOCS_URL } from "@/lib/site";

const title = "Contact";
const description = "Write to us about your project, and we can help you choose a service.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/contact"),
  ...buildSocialMetadata({ title, description, imageAlt: "Contact Medialane" }),
};

const INCLUDE = [
  { title: "Your project", description: "What you would like to do, such as registering a catalog or issuing tickets." },
  { title: "Size", description: "A rough number of items, recipients or API calls." },
  { title: "Location", description: "Where your organization and your audience are." },
  { title: "Timing", description: "Any dates we should know about, such as an event or a launch." },
];

export default function ContactPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} primary={{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }} />
      <Stacked title="What to include" description="These details help us reply with something useful.">
        <Rows items={INCLUDE} />
      </Stacked>
      <ReadMore
        links={[
          { label: "Documentation", href: DOCS_URL },
          { label: "Support", href: `${DOCS_URL}/support` },
          { label: "Services", href: "/services" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />
    </ContentPage>
  );
}
