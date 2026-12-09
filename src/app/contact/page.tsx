import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, ReadMore, Stacked } from "@/components/site/content";
import { ProjectBrief } from "@/components/site/project-brief";
import { CONTACT_EMAIL, DOCS_URL } from "@/lib/site";

const title = "Contact";
const description = "Write to us about your project, and we can help you choose a service.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/contact"),
  ...buildSocialMetadata({ title, description, imageAlt: "Contact Medialane" }),
};

export default function ContactPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/payments.webp" primary={{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }} secondary={{ label: "Questions", href: "/questions" }} />
      <Stacked title="Describe your project" description="Fill in what you know. The button opens a message in your mail app, ready to review and send.">
        <ProjectBrief />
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
