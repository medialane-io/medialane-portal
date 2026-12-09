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
import { estimateRun, type EstimateInput } from "@/lib/launchpad/estimate";
import { livePricing } from "@/lib/live-data";
import { costLabel, type PricingRule } from "@/lib/pricing-groups";
import { SERVICES, photoLinks, type ServiceSlug } from "@/lib/services-content";

interface Example {
  title: string;
  description: string;
  image: string;
  rows: { label: string; value: string }[];
  run?: EstimateInput;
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

export function exampleRows({ rows, run }: Pick<Example, "rows" | "run">, rules: PricingRule[]) {
  const estimate = run ? estimateRun(rules, run) : null;
  return estimate ? [...rows, { label: "Estimated cost", value: costLabel(estimate.total) }] : rows;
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
