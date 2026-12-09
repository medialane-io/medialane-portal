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

export function PageIntro({ title, description }: { title: string; description: string }) {
  return (
    <header className="max-w-3xl">
      <h1 className="font-display text-[2.6rem] font-semibold leading-[1.02] text-foreground sm:text-6xl sm:leading-[1.02] lg:text-7xl lg:leading-[1.02]">{title}</h1>
      <p className={`mt-6 text-pretty text-lg leading-normal sm:text-xl ${SOFT}`}>{description}</p>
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

export function Split({ id, title, description, children }: { id?: string; title: string; description?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-24 ${SPLIT}`}>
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

export function Rows({ items }: { items: { title: string; description: ReactNode; href?: string; note?: ReactNode }[] }) {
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

export function Text({ children }: { children: ReactNode }) {
  return <div className={`max-w-3xl space-y-5 text-pretty text-[1.0625rem] leading-relaxed ${SOFT} [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4`}>{children}</div>;
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[36rem] border-collapse text-left text-[0.9375rem] leading-relaxed">
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="pb-3 pr-6 align-bottom font-medium text-foreground">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className={RULE}>
              {row.map((cell, column) =>
                column === 0 ? (
                  <th key={column} scope="row" className="py-3.5 pr-6 align-top font-medium text-foreground">
                    {cell}
                  </th>
                ) : (
                  <td key={column} className={`py-3.5 pr-6 align-top ${SOFT}`}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
