import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export interface TextItem {
  title: string;
  description: string;
}

const SOFT = "text-foreground/70";
const RULE = "border-t border-foreground/10";
export const CONTROL = "h-12 w-full rounded-xl border border-foreground/15 bg-transparent px-4 text-base text-foreground placeholder:text-foreground/40";
const SPLIT = "grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20";

export function ContentPage({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-screen-xl space-y-24 px-4 pb-24 pt-28 sm:px-6 lg:space-y-32 lg:pb-32 lg:pt-40">{children}</div>;
}

export function TextLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  const classes = `transition-colors hover:text-primary ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={classes}>
      {children}
    </a>
  );
}

export interface Action {
  label: string;
  href: string;
}

export function MoreLink({ label, href }: Action) {
  return (
    <TextLink href={href} className="inline-block text-[0.9375rem] font-medium underline decoration-foreground/25 underline-offset-4">
      {label}
    </TextLink>
  );
}

export function PageIntro({
  title,
  description,
  image,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  image?: string;
  primary?: Action;
  secondary?: Action;
}) {
  const text = (
    <div className="max-w-3xl">
      <h1 className="font-display text-[2.6rem] font-semibold leading-[1.02] text-foreground sm:text-6xl sm:leading-[1.02] lg:text-7xl lg:leading-[1.02]">{title}</h1>
      <p className={`mt-6 text-pretty text-lg leading-normal sm:text-xl ${SOFT}`}>{description}</p>
      {primary || secondary ? (
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-[0.9375rem] font-medium">
          {primary ? (
            <TextLink href={primary.href} className="rounded-full bg-foreground px-6 py-3 text-background hover:!text-background hover:opacity-85">
              {primary.label}
            </TextLink>
          ) : null}
          {secondary ? <TextLink href={secondary.href}>{secondary.label}</TextLink> : null}
        </div>
      ) : null}
    </div>
  );
  if (!image) return <header>{text}</header>;
  return (
    <header className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      {text}
      <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
        <Image src={image} alt="" fill priority sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    </header>
  );
}

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="max-w-xl space-y-3.5">
      <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem] lg:text-[2.5rem]">{title}</h2>
      {children ? <p className={`text-pretty text-[1.0625rem] leading-relaxed ${SOFT}`}>{children}</p> : null}
    </div>
  );
}

export function Stacked({ id, title, description, children }: { id?: string; title: string; description?: string; children?: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-9">
      <Heading title={title}>{description}</Heading>
      {children}
    </section>
  );
}

export function Split({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className={SPLIT}>
      <Heading title={title}>{description}</Heading>
      <div>{children}</div>
    </section>
  );
}

export function Point({ title, description }: TextItem) {
  return (
    <div className="space-y-1.5">
      <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
      <p className={`text-pretty text-[0.9375rem] leading-relaxed ${SOFT}`}>{description}</p>
    </div>
  );
}

export function Points({ items }: { items: TextItem[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-10 lg:pt-2">
      {items.map((item) => (
        <Point key={item.title} {...item} />
      ))}
    </div>
  );
}

export function PhotoLinks({ items, columns }: { items: (TextItem & { href: string; image: string; note?: string | null })[]; columns: 2 | 3 }) {
  return (
    <ul className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : "lg:gap-y-16"}`}>
      {items.map((item) => (
        <li key={item.title}>
          <TextLink href={item.href} className="group block space-y-5">
            <span className="relative block aspect-[3/2] overflow-hidden rounded-3xl">
              <Image src={item.image} alt="" fill sizes={`(min-width: 1024px) ${columns === 3 ? "33vw" : "50vw"}, (min-width: 640px) 50vw, 100vw`} className="object-cover" />
            </span>
            <span className="block space-y-1.5">
              <span className="block font-display text-xl font-semibold">{item.title}</span>
              <span className={`block max-w-md text-pretty text-[0.9375rem] leading-relaxed ${SOFT}`}>{item.description}</span>
              {item.note ? <span className="block text-[0.9375rem] font-medium">{item.note}</span> : null}
            </span>
          </TextLink>
        </li>
      ))}
    </ul>
  );
}

export function Feature({
  title,
  description,
  image,
  alt = "",
  imageSide,
  action,
  children,
}: TextItem & { image: string; alt?: string; imageSide: "left" | "right"; action?: Action; children?: ReactNode }) {
  return (
    <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl ${imageSide === "right" ? "lg:order-last" : ""}`}>
        <Image src={image} alt={alt} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="space-y-7">
        <Heading title={title}>{description}</Heading>
        {children}
        {action ? <MoreLink {...action} /> : null}
      </div>
    </section>
  );
}

export function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="flex flex-wrap gap-x-16 gap-y-6">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse gap-1">
          <dt className={`text-[0.9375rem] ${SOFT}`}>{item.label}</dt>
          <dd className="font-display text-4xl font-semibold tabular-nums text-foreground sm:text-5xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({ steps }: { steps: readonly TextItem[] }) {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4 lg:block lg:space-y-4">
          <span aria-hidden className="w-5 shrink-0 font-display text-2xl font-semibold leading-none text-primary lg:block">
            {index + 1}
          </span>
          <Point {...step} />
        </li>
      ))}
    </ol>
  );
}

export function Rows({ items }: { items: (TextItem & { href?: string; note?: ReactNode })[] }) {
  const columns = items.some((item) => item.note) ? "lg:grid-cols-[13rem_1fr_20rem]" : "lg:grid-cols-[18rem_1fr]";
  return (
    <ul>
      {items.map((item) => (
        <li key={item.title} className={`grid gap-1.5 py-5 text-[0.9375rem] leading-relaxed lg:items-baseline lg:gap-12 ${columns} ${RULE}`}>
          <h3 className="font-display text-lg font-semibold text-foreground">{item.href ? <TextLink href={item.href}>{item.title}</TextLink> : item.title}</h3>
          <p className={`max-w-2xl text-pretty ${SOFT}`}>{item.description}</p>
          {item.note ? <p className={`text-pretty ${SOFT}`}>{item.note}</p> : null}
        </li>
      ))}
    </ul>
  );
}

export function Facts({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="text-[0.9375rem]">
      {rows.map((row) => (
        <div key={row.label} className={`flex justify-between gap-4 py-3 ${RULE}`}>
          <dt className={SOFT}>{row.label}</dt>
          <dd className="text-right font-medium tabular-nums text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export interface Question {
  question: string;
  answer: string;
}

export function Questions({ title = "Questions", items }: { title?: string; items: Question[] }) {
  return (
    <Split title={title}>
      {items.map((item) => (
        <details key={item.question} className={`group ${RULE}`}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1.0625rem] font-medium text-foreground [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden className={`text-2xl font-normal leading-none transition-transform group-open:rotate-45 ${SOFT}`}>
              +
            </span>
          </summary>
          <p className={`max-w-2xl text-pretty pb-5 pr-8 leading-relaxed ${SOFT}`}>{item.answer}</p>
        </details>
      ))}
    </Split>
  );
}

export function ReadMore({ description, links }: { description?: string; links: Action[] }) {
  return (
    <Split title="Read more" description={description}>
      <ul className="font-medium text-foreground">
        {links.map((link) => (
          <li key={link.label} className={RULE}>
            <TextLink href={link.href} className="block py-3.5">
              {link.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </Split>
  );
}

export function VideoFrame({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative mx-auto aspect-video w-full max-w-4xl overflow-hidden rounded-3xl bg-[hsl(var(--brand-navy))]">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
