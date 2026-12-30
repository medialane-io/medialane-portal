import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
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
        {actions ? <Actions items={actions} className="mt-8 justify-center" /> : null}
        {children ? <div className="mt-14 w-full">{children}</div> : null}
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
  actions,
  children,
}: {
  title: string;
  description?: ReactNode;
  hue?: Hue;
  heading?: "h1" | "h2";
  aside?: ReactNode;
  actions?: readonly Action[];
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
            {actions ? <Actions items={actions} className="mt-8" /> : null}
          </div>
          {aside ? <div className="flex justify-center lg:justify-end">{aside}</div> : null}
        </div>
        {children ? <div className="mt-14">{children}</div> : null}
      </div>
    </section>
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
export function AsideHeader({ title, description, aside, actions }: { title: string; description: string; aside: ReactNode; actions?: readonly Action[] }) {
  return (
    <header className={`${WIDE} pt-32 lg:pt-40`}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className={`${TITLE} text-balance text-foreground`}>{title}</h1>
          <p className={`${LEAD} mt-6 max-w-xl text-foreground/70`}>{description}</p>
          {actions ? <Actions items={actions} className="mt-8" /> : null}
        </div>
        <div className="flex justify-center lg:justify-end">{aside}</div>
      </div>
    </header>
  );
}

/* Explaining blocks, used in the same order on every service page: in plain terms, use cases, questions, next step. */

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

/** A rounded photo for a section that sits beside text. */
export function Photo({ image, className = "aspect-[4/3]" }: { image: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] ${className}`}>
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
    </div>
  );
}

/**
 * Text or a list beside a rounded photo. On wide screens the photo takes the height of the text, and never less than a set minimum;
 * with `stretch` off it keeps its 4:3 shape, for a photo whose subject would be cropped beside a long list.
 */
export function PhotoSplit({ image, photo = "right", stretch = true, children }: { image: string; photo?: "left" | "right"; stretch?: boolean; children: ReactNode }) {
  const picture = <Photo image={image} className={stretch ? "aspect-[4/3] lg:aspect-auto lg:min-h-[20rem]" : "aspect-[4/3] self-center"} />;
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
      {photo === "left" ? picture : null}
      <div className="min-w-0 self-center">{children}</div>
      {photo === "right" ? picture : null}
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

/** Cards for related points, each with a brand-colored accent. No numbering. */
export function Steps({ steps }: { steps: readonly { title: string; description: string }[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => {
        const hue = SEQUENCE_HUES[index % SEQUENCE_HUES.length]!;
        return (
          <li key={step.title} style={hueVar(hue)} className="surface flex flex-col gap-4 p-6 sm:p-7">
            <span aria-hidden className="h-1.5 w-10 rounded-full bg-[hsl(var(--h))]" />
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* The record card, after the record on medialane.com.br */

/* Connection diagrams, after the ones on medialane.com.br */

/** The page body: full-width bands and headers sit directly in it, other sections inside `Wide`. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="space-y-20 pb-20 lg:space-y-28 lg:pb-28 [&>.band:last-child]:-mb-20 lg:[&>.band:last-child]:-mb-28 [&>.scene-hero:first-child+*]:!mt-16 lg:[&>.scene-hero:first-child+*]:!mt-20">{children}</div>;
}
