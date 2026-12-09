import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, Stacked } from "@/components/site/content";
import { ProjectBrief } from "@/components/site/project-brief";
import { CONTACT_EMAIL } from "@/lib/site";

const title = "Contact";
const description = `Write to ${CONTACT_EMAIL} about your project, an integration or a partnership.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/contact"),
  ...buildSocialMetadata({ title, description, imageAlt: "Contact Medialane" }),
};

export default function ContactPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />
      <Stacked title="Project brief" description="Fill in what you know. The message opens in your mail app, ready to review and send.">
        <ProjectBrief />
      </Stacked>
    </ContentPage>
  );
}
