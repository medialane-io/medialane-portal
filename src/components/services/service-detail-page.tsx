import { CostCalculator } from "@/components/site/cost-calculator";
import {
  ContentPage,
  Facts,
  Feature,
  MoreLink,
  PageIntro,
  PhotoLinks,
  Questions,
  Rows,
  Stacked,
  Steps,
  type Action,
  type Question,
  type TextItem,
} from "@/components/site/content";
import { exampleRows, type ExampleRun } from "@/lib/launchpad/example";
import { livePricing } from "@/lib/live-data";
import { SERVICES, photoLinks, type ServiceSlug } from "@/lib/services-content";

interface Example extends ExampleRun {
  title: string;
  description: string;
  image: string;
}

export interface ServiceDetailContent {
  slug: ServiceSlug;
  description: string;
  cta: Action;
  steps: readonly TextItem[];
  example: Example;
  details: TextItem[];
  questions: Question[];
  related: ServiceSlug[];
  guide: Action;
}

export async function ServiceDetailPage({ content }: { content: ServiceDetailContent }) {
  const { title, image, estimate } = SERVICES[content.slug];
  const rules = (await livePricing())?.pricing.rules ?? [];

  return (
    <ContentPage>
      <PageIntro title={title} description={content.description} image={image} primary={content.cta} secondary={{ label: "All services", href: "/services" }} />
      <Stacked title="How it works">
        <Steps steps={content.steps} />
      </Stacked>
      <Feature title={`Example: ${content.example.title}`} description={content.example.description} image={content.example.image} imageSide="left">
        <Facts rows={exampleRows(content.example, rules)} />
      </Feature>
      <Stacked title="Details">
        <Rows items={content.details} />
      </Stacked>
      {estimate && rules.length > 0 ? (
        <Stacked title="Estimate the cost">
          <CostCalculator rules={rules} service={estimate} />
        </Stacked>
      ) : null}
      <Questions items={content.questions} />
      <Stacked title="Related services">
        <PhotoLinks items={photoLinks(content.related)} columns={3} />
        <MoreLink {...content.guide} />
      </Stacked>
    </ContentPage>
  );
}
