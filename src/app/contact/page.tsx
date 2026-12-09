import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { Stacked } from "@/components/site/content";
import { Page, SimpleHeader, Wide } from "@/components/site/visuals";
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
    <Page>
      <SimpleHeader title={title} description={description} />
      <Wide narrow>
        <div className="panel p-6 sm:p-10 lg:p-14">
          <Stacked title="Project brief" description="Fill in what you know. The message opens in your mail app, ready to review and send.">
            <ProjectBrief />
          </Stacked>
        </div>
      </Wide>
    </Page>
  );
}
