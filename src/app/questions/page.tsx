import type { Metadata } from "next";
import { ContentPage, PageIntro, Questions, ReadMore } from "@/components/site/content";
import { TOPICS, questions } from "@/lib/questions";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DOCS_URL } from "@/lib/site";

const title = "Questions";
const description = "Answers about registering work, sending assets, licenses, costs and the API.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/questions"),
  ...buildSocialMetadata({ title, description, imageAlt: "Questions about Medialane" }),
};

export default function QuestionsPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} primary={{ label: "Ask us", href: "/contact" }} secondary={{ label: "Documentation", href: DOCS_URL }} />
      {TOPICS.map((topic) => (
        <Questions key={topic.title} title={topic.title} items={questions(...topic.ids)} />
      ))}
      <ReadMore
        links={[
          { label: "How it works", href: "/platform" },
          { label: "Pricing", href: "/pricing" },
          { label: "Support", href: `${DOCS_URL}/support` },
        ]}
      />
    </ContentPage>
  );
}
