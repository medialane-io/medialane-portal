import {
  ContentPage,
  PageIntro,
  Questions,
  ReadMore,
  Rows,
  Stacked,
  Steps,
  type Action,
  type Question,
  type TextItem,
} from "@/components/site/content";

export interface ServiceDetailContent {
  title: string;
  description: string;
  cta: Action;
  image: string;
  steps: TextItem[];
  details: TextItem[];
  questions: Question[];
  links: Action[];
}

export function ServiceDetailPage({ content }: { content: ServiceDetailContent }) {
  return (
    <ContentPage>
      <PageIntro
        title={content.title}
        description={content.description}
        image={content.image}
        primary={content.cta}
        secondary={{ label: "All services", href: "/services" }}
      />
      <Stacked title="How it works">
        <Steps steps={content.steps} />
      </Stacked>
      <Stacked title="Details">
        <Rows items={content.details} />
      </Stacked>
      <Questions items={content.questions} />
      <ReadMore links={content.links} />
    </ContentPage>
  );
}
