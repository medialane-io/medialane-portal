import Link from "next/link";
import type { ReactNode } from "react";

/* Text pieces: headings, paragraphs, links, tables. Page sections and graphics are in visuals.tsx. */

const SOFT = "text-foreground/70";
const RULE = "border-t border-foreground/10";
export const CONTROL = "h-12 w-full rounded-xl border border-foreground/15 bg-transparent px-4 text-base text-foreground placeholder:text-foreground/40";
const SPLIT = "grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20";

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
