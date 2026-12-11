import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowLeftRight,
  Bot,
  Building2,
  CircleDollarSign,
  Code,
  FileCode2,
  FileText,
  Globe,
  KeyRound,
  Layers,
  MonitorSmartphone,
  RefreshCcw,
  Send,
  ServerCog,
  User,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { AssetRecord } from "@/lib/live-data";
import { TextLink, type Action } from "./content";
import { SceneCanvas } from "./scene-canvas";

/* Page sections and graphics: headers, bands, cards, diagrams. Text pieces are in content.tsx. */

export type Hue = "blue" | "purple" | "rose" | "orange" | "maeve";

const hueVar = (hue: Hue) => ({ "--h": `var(--brand-${hue})` }) as CSSProperties;

/** The order brand colors take in sequences: diagram nodes and steps. */
const SEQUENCE_HUES: Hue[] = ["blue", "purple", "maeve", "rose", "orange"];

const WIDE = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const TITLE = "font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl sm:leading-[1.02] lg:text-7xl lg:leading-[1.02]";
const LEAD = "text-pretty text-lg leading-normal sm:text-xl";

/* Headers. Each page uses one of these, and no two neighbouring subjects share one. */

/** Links styled as buttons: the first is the primary action. */
export function Actions({ items, className = "" }: { items: readonly Action[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((item, index) => {
        const className = `btn ${index === 0 ? "btn-primary" : "btn-ghost"}`;
        return item.href.startsWith("/") ? (
          <Link key={item.href} href={item.href} className={className}>
            {item.label}
          </Link>
        ) : (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
            {item.label}
          </a>
        );
      })}
    </div>
  );
}

/** The home page's opening: light streaks on navy, after medialane.com.br. */
export function SceneHero({ title, description, actions, children }: { title: string; description: string; actions?: readonly Action[]; children?: ReactNode }) {
  return (
    <header className="scene-hero on-dark">
      <SceneCanvas />
      <div className={`${WIDE} flex min-h-[min(92svh,54rem)] flex-col items-center justify-center pb-16 pt-32 text-center lg:pt-36`}>
        <h1 className={`${TITLE} max-w-4xl text-balance`}>{title}</h1>
        <p className={`${LEAD} mt-6 max-w-2xl text-white/80`}>{description}</p>
        {actions?.length ? <Actions items={actions} className="mt-10 justify-center" /> : null}
        {children ? <div className="mt-14 w-full">{children}</div> : null}
      </div>
    </header>
  );
}

export function CenteredHero({ title, description, compact = false, children }: { title: string; description: string; compact?: boolean; children?: ReactNode }) {
  return (
    <header>
      <div className={`${WIDE} flex ${compact ? "min-h-[30rem] lg:min-h-[36rem]" : "min-h-[min(88svh,52rem)]"} flex-col items-center justify-center pb-20 pt-32 text-center lg:pt-40`}>
        <h1 className={`${TITLE} max-w-4xl text-balance text-foreground`}>{title}</h1>
        <p className={`${LEAD} mt-7 max-w-3xl text-foreground/70`}>{description}</p>
        {children ? <div className="mt-12 w-full">{children}</div> : null}
      </div>
    </header>
  );
}

export function CenteredHeader({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header>
      <div className={`${WIDE} flex flex-col items-center pb-16 pt-36 text-center lg:pb-24 lg:pt-48`}>
        <h1 className={`${TITLE} max-w-4xl text-balance text-foreground`}>{title}</h1>
        <p className={`${LEAD} mt-6 max-w-2xl text-foreground/70`}>{description}</p>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </header>
  );
}

export function LeftHeader({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className={`${WIDE} pt-32 lg:pt-44`}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
        <h1 className={`${TITLE} text-foreground`}>{title}</h1>
        <p className={`${LEAD} text-foreground/70 lg:pb-2`}>{description}</p>
      </div>
      {children ? <div className="mt-10 lg:mt-14">{children}</div> : null}
    </header>
  );
}

export function CompactHeader({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className={`${WIDE} pt-32 lg:pt-40`}>
      <h1 className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">{description}</p>
      {children ? <div className="mt-8">{children}</div> : null}
    </header>
  );
}

export function SimpleHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className={`${WIDE} flex flex-col items-center pt-32 text-center lg:pt-40`}>
      <h1 className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 sm:text-lg">{description}</p>
    </header>
  );
}

/** A tinted band across the page. With `aside`, the text sits left and the aside right. */
export function Band({
  title,
  description,
  hue = "blue",
  heading = "h2",
  aside,
  children,
}: {
  title: string;
  description?: ReactNode;
  hue?: Hue;
  heading?: "h1" | "h2";
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const Heading = heading;
  const size = heading === "h1" ? TITLE : "font-display text-[1.9rem] font-semibold leading-[1.1] sm:text-[2.4rem] lg:text-5xl";
  return (
    <section className="band" style={hueVar(hue)}>
      <div className={`${WIDE} ${heading === "h1" ? "pb-20 pt-36 lg:pb-28 lg:pt-48" : "py-20 lg:py-28"}`}>
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20" : ""}>
          <div className="max-w-2xl">
            <Heading className={`${size} text-balance text-foreground`}>{title}</Heading>
            {description ? <div className="mt-6 space-y-4 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 sm:text-lg [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/30 [&_a]:underline-offset-4">{description}</div> : null}
          </div>
          {aside ? <div className="flex justify-center lg:justify-end">{aside}</div> : null}
        </div>
        {children ? <div className="mt-14">{children}</div> : null}
      </div>
    </section>
  );
}

/** A photo behind the title, faded into the page background so the text stays readable. */
export function PhotoHero({ image, title, description, children }: { image: string; title: string; description: string; children?: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden bg-background text-foreground">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-70" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/10" />
      <div className={`${WIDE} flex min-h-[34rem] flex-col justify-end pb-16 pt-40 lg:min-h-[40rem] lg:pb-20`}>
        <h1 className={`${TITLE} max-w-3xl text-balance`}>{title}</h1>
        <p className={`${LEAD} mt-6 max-w-2xl text-foreground/75`}>{description}</p>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </header>
  );
}

/** Title and text on the left, a rounded photo on the right. */
export function MediaHeader({ image, title, description, children }: { image: string; title: string; description: string; children?: ReactNode }) {
  return (
    <header className={`${WIDE} pt-32 lg:pt-40`}>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h1 className={`${TITLE} text-balance text-foreground`}>{title}</h1>
          <p className={`${LEAD} mt-6 max-w-xl text-foreground/70`}>{description}</p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        <Photo image={image} />
      </div>
    </header>
  );
}

/** Title, text and actions on the left, any illustration (a record card, a diagram) on the right. */
export function AsideHeader({ title, description, actions, aside }: { title: string; description: string; actions?: readonly Action[]; aside: ReactNode }) {
  return (
    <header className={`${WIDE} pt-32 lg:pt-40`}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className={`${TITLE} text-balance text-foreground`}>{title}</h1>
          <p className={`${LEAD} mt-6 max-w-xl text-foreground/70`}>{description}</p>
          {actions?.length ? <Actions items={actions} className="mt-9" /> : null}
        </div>
        <div className="flex justify-center lg:justify-end">{aside}</div>
      </div>
    </header>
  );
}

/** Text on the left, the photo fading in from the right. */
export function SidePhotoHero({ image, title, description }: { image: string; title: string; description: string }) {
  return (
    <header className="relative isolate overflow-hidden">
      <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[62%]">
        <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="side-photo object-cover object-[55%_center]" />
      </div>
      <div className={`${WIDE} relative lg:flex lg:min-h-[38rem] lg:items-center`}>
        <div className="max-w-xl pb-4 pt-8 lg:py-40">
          <h1 className={`${TITLE} text-foreground`}>{title}</h1>
          <p className={`${LEAD} mt-6 text-foreground/70`}>{description}</p>
        </div>
      </div>
    </header>
  );
}

/* Explaining blocks, used in the same order on every service page: in plain terms, use cases, questions, next step. */

/** What a concept means, without jargon. */
export function PlainTerms({ title, label = "In plain terms", children }: { title: string; label?: string; children: ReactNode }) {
  return (
    <section className={`${WIDE}`}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-[hsl(var(--brand-blue))]">{label}</p>
          <h2 className="mt-3 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[2.4rem]">{title}</h2>
        </div>
        <div className="space-y-5 text-pretty text-lg leading-relaxed text-foreground/75 lg:pt-8 [&_strong]:font-semibold [&_strong]:text-foreground [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4">
          {children}
        </div>
      </div>
    </section>
  );
}

export interface UseCase {
  icon: LucideIcon;
  hue?: Hue;
  title: string;
  description: ReactNode;
}

/** Who uses a service and for what, with an example each. */
export function UseCases({ title = "Who it is for", description, items }: { title?: string; description?: ReactNode; items: readonly UseCase[] }) {
  return (
    <section className={`${WIDE} space-y-10`}>
      <div className="max-w-2xl space-y-3.5">
        <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem] lg:text-[2.5rem]">{title}</h2>
        {description ? <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">{description}</p> : null}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <IconCard key={item.title} icon={item.icon} hue={item.hue ?? "blue"} title={item.title} description={item.description} />
        ))}
      </div>
    </section>
  );
}

/** Short answers to what a buyer asks before starting. */
export function Questions({ title = "Questions", items }: { title?: string; items: readonly { question: string; answer: ReactNode }[] }) {
  return (
    <section className={`${WIDE} grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
      <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem] lg:text-[2.5rem]">{title}</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.question} className="surface group px-6 py-5 sm:px-7 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold text-foreground">
              {item.question}
              <span aria-hidden className="text-2xl font-normal leading-none text-foreground/40 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-3 space-y-3 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

/** The closing call to action of a page. */
export function NextStep({ title, description, actions }: { title: string; description: string; actions: readonly Action[] }) {
  return (
    <section className={WIDE}>
      <div className="scene-hero on-dark rounded-[2rem] px-7 py-12 text-center sm:px-12 sm:py-16">
        <h2 className="mx-auto max-w-2xl text-balance font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-[1.0625rem] leading-relaxed text-white/75">{description}</p>
        <Actions items={actions} className="mt-8 justify-center" />
      </div>
    </section>
  );
}

/* Pieces */

export function Wide({ className = "", narrow = false, children }: { className?: string; narrow?: boolean; children: ReactNode }) {
  return <div className={`${narrow ? "mx-auto w-full max-w-4xl px-4 sm:px-6" : WIDE} ${className}`}>{children}</div>;
}

function IconTile({ icon: Icon, hue = "blue", size = "md" }: { icon: LucideIcon; hue?: Hue; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "h-9 w-9 [&_svg]:h-5 [&_svg]:w-5", md: "h-12 w-12 [&_svg]:h-6 [&_svg]:w-6", lg: "h-16 w-16 [&_svg]:h-8 [&_svg]:w-8" };
  return (
    <span aria-hidden style={hueVar(hue)} className={`icon-tile ${sizes[size]}`}>
      <Icon strokeWidth={2} />
    </span>
  );
}

export function IconCard({ icon, hue = "blue", title, description, href }: { icon: LucideIcon; hue?: Hue; title: string; description: ReactNode; href?: string }) {
  return (
    <div style={hueVar(hue)} className="surface flex h-full flex-col gap-5 p-7 sm:p-8">
      <IconTile icon={icon} hue={hue} />
      <div className="space-y-2">
        <h3 className="font-display text-xl font-semibold text-foreground">{href ? <TextLink href={href}>{title}</TextLink> : title}</h3>
        <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{description}</p>
      </div>
    </div>
  );
}

/** A rounded photo for a section that sits beside text. */
export function Photo({ image, className = "aspect-[4/3]" }: { image: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] ${className}`}>
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
    </div>
  );
}

export function ImageCard({ image, title, description, href, tall = false }: { image: string; title: string; description: ReactNode; href?: string; tall?: boolean }) {
  return (
    <div className="group surface flex flex-col overflow-hidden">
      <div className={`relative overflow-hidden ${tall ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="card-media object-cover" />
      </div>
      <div className="space-y-2 p-6 sm:p-7">
        <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">{href ? <TextLink href={href}>{title}</TextLink> : title}</h3>
        <div className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{description}</div>
      </div>
    </div>
  );
}

export function Chips({ items, hue = "blue", label }: { items: readonly string[]; hue?: Hue; label?: string }) {
  return (
    <ul aria-label={label} style={hueVar(hue)} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function DotList({ items }: { items: readonly { title: string; description: ReactNode; hue: Hue; href?: string }[] }) {
  return (
    <ul className="space-y-7">
      {items.map((item) => (
        <li key={item.title} style={hueVar(item.hue)} className="grid grid-cols-[0.75rem_1fr] gap-x-4">
          <span aria-hidden className="mt-2 h-2.5 w-2.5 rounded-full bg-[hsl(var(--h))]" />
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-foreground">{item.href ? <TextLink href={item.href}>{item.title}</TextLink> : item.title}</h3>
            <p className="max-w-2xl text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Numbered cards for a sequence of steps. */
export function Steps({ steps }: { steps: readonly { title: string; description: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => {
        const hue = SEQUENCE_HUES[index % SEQUENCE_HUES.length]!;
        return (
          <li key={step.title} style={hueVar(hue)} className="surface flex flex-col gap-5 p-6 sm:p-7">
            <span aria-hidden className="icon-tile h-10 w-10 font-display text-lg font-semibold">
              {index + 1}
            </span>
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function BigFigure({ value, children }: { value: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-10">
      <p className="font-display text-primary text-[6rem] font-semibold leading-none tabular-nums sm:text-[9rem]">{value}</p>
      <p className="max-w-md text-pretty pb-3 text-[1.0625rem] leading-relaxed text-foreground/70">{children}</p>
    </div>
  );
}

/* The record card, after the record on medialane.com.br */

const POLICIES = ["Allowed", "Training Only", "Not Allowed"] as const;
const POLICY_HUE: Record<(typeof POLICIES)[number], Hue> = { Allowed: "blue", "Training Only": "purple", "Not Allowed": "rose" };

export function RecordCard({ record, caption }: { record: AssetRecord; caption?: ReactNode }) {
  const policy = record.terms.find((term) => term.label === "AI policy")?.value.toLowerCase();
  const rows = record.terms.filter((term) => term.label !== "AI policy");
  return (
    <figure aria-label={record.name} className="record-card w-full max-w-[34rem] text-left">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-muted">
          {record.image ? <Image src={record.image} alt="" fill sizes="64px" className="object-cover" /> : null}
        </div>
        <p className="min-w-0 flex-1 truncate font-display text-xl font-semibold">{record.name}</p>
        <span className="record-badge">Verified</span>
      </div>
      <dl className="mt-5">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-t border-foreground/[0.07] py-3 text-[0.9375rem]">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="break-words font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-foreground/[0.07] pt-4">
        <p className="mb-3 text-sm text-muted-foreground">AI policy</p>
        <ul className="flex flex-wrap gap-2">
          {POLICIES.map((name) => {
            const on = policy === name.toLowerCase();
            return (
              <li key={name} aria-current={on ? "true" : undefined} style={hueVar(POLICY_HUE[name])} className={on ? "policy policy-on" : "policy"}>
                {name}
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-5 text-sm text-muted-foreground">{caption ?? <TextLink href={record.href}>View this asset on medialane.io</TextLink>}</figcaption>
    </figure>
  );
}

/* Connection diagrams, after the ones on medialane.com.br */

const FLOW_ICONS = {
  user: User,
  wallet: Wallet,
  contract: FileCode2,
  medialane: Layers,
  agent: Bot,
  system: ServerCog,
  app: MonitorSmartphone,
  network: Globe,
  bridge: ArrowLeftRight,
  money: CircleDollarSign,
  code: Code,
  key: KeyRound,
  send: Send,
  retry: RefreshCcw,
  business: Building2,
  file: FileText,
} satisfies Record<string, LucideIcon>;

export interface FlowNode {
  title: string;
  icon: keyof typeof FLOW_ICONS;
  note?: string;
  /** The label of the connection that leads into this node. */
  link?: string;
}

export function Flow({ label, nodes }: { label: string; nodes: readonly FlowNode[] }) {
  return (
    <ol aria-label={label} className="flow">
      {nodes.flatMap((node, index) => {
        const Icon = FLOW_ICONS[node.icon];
        const item = (
          <li key={node.title} className="flow-node" style={{ ...hueVar(SEQUENCE_HUES[index % SEQUENCE_HUES.length]!), "--k": index } as CSSProperties}>
            <span aria-hidden className="flow-icon">
              <Icon strokeWidth={2} />
            </span>
            <span className="flow-title">{node.title}</span>
            {node.note ? <span className="flow-note">{node.note}</span> : null}
          </li>
        );
        if (index === 0) return [item];
        return [
          <li key={`${node.title}-link`} className="flow-link">
            <span className="flow-line" aria-hidden />
            {node.link ? <span className="flow-label">{node.link}</span> : null}
          </li>,
          item,
        ];
      })}
    </ol>
  );
}

/** A tinted block for diagrams and the record card. */
export function Stage({ hue = "blue", children, className = "" }: { hue?: Hue; children: ReactNode; className?: string }) {
  return (
    <div style={hueVar(hue)} className={`surface relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

/** The page body: full-width bands and headers sit directly in it, other sections inside `Wide`. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="space-y-20 pb-20 lg:space-y-28 lg:pb-28 [&>.band:last-child]:-mb-20 lg:[&>.band:last-child]:-mb-28 [&>.scene-hero:first-child+*]:!mt-16 lg:[&>.scene-hero:first-child+*]:!mt-20">{children}</div>;
}
