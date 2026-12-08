import Link from "next/link";
import type { CSSProperties } from "react";
import { MedialaneLogoFull } from "@medialane/ui/brand-logo";
import { PRIVACY_URL, TERMS_URL } from "@/lib/site";
import { FEATURE_GROUPS, LINK_GROUPS } from "./footer-content";

const SOFT = "text-foreground/70";
const LINK_CLASS = "transition-colors hover:text-primary";

function FooterLink({ href, label, className = LINK_CLASS }: { href: string; label: string; className?: string }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {label}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-auto bg-secondary/55 text-foreground dark:bg-card/70">
      <div className="mx-auto w-full max-w-screen-xl px-4 pb-8 pt-16 sm:px-6 lg:pb-10 lg:pt-24">
        <section className="grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <h2 className="text-balance font-display text-[1.65rem] font-semibold leading-[1.14] sm:text-[1.875rem] xl:text-[2.5rem]">
            Creator launchpad and NFT Marketplace powered with STARKs and <span className="whitespace-nowrap">Zero-Knowledge</span> Proofs
          </h2>
          <div className="space-y-7 lg:pt-1">
            <p className={`text-pretty text-[1.0625rem] leading-relaxed ${SOFT}`}>
              Tokenization turns something you own into a digital record you can license, trade and verify. Medialane keeps that record on Starknet, open to
              creators, organizations, developers and AI agents.
            </p>
            <div className="flex items-center gap-6 text-[0.9375rem] font-medium">
              <FooterLink
                href="/contact"
                label="Contact"
                className="rounded-full bg-foreground px-6 py-3 text-background transition-opacity hover:opacity-85"
              />
              <FooterLink href="/platform" label="How it works" />
            </div>
          </div>
        </section>

        <section
          aria-label="Features"
          className="scrollbar-none -mx-4 mt-14 flex snap-x snap-mandatory scroll-px-4 gap-9 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:mt-20 lg:grid-cols-4 lg:grid-rows-[repeat(5,auto)] lg:gap-x-12 lg:gap-y-6"
        >
          {FEATURE_GROUPS.map(({ title, hue, features }) => (
            <div
              key={title}
              style={{ "--hue": hue } as CSSProperties}
              className="flex w-[78%] shrink-0 snap-start flex-col gap-6 sm:w-auto lg:row-span-5 lg:grid lg:grid-rows-subgrid"
            >
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <ul className="space-y-6 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:space-y-0">
                {features.map(({ icon: Icon, title: name, description }) => (
                  <li key={name} className="flex gap-3.5">
                    <Icon
                      aria-hidden
                      strokeWidth={1.6}
                      className="mt-0.5 h-5 w-5 shrink-0 text-[color-mix(in_srgb,hsl(var(--hue))_78%,hsl(var(--foreground)))]"
                    />
                    <div className="space-y-0.5">
                      <h4 className="text-[0.9375rem] font-medium">{name}</h4>
                      <p className={`text-pretty text-sm ${SOFT}`}>{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <nav
          aria-label="Footer"
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-foreground/10 pt-12 sm:grid-cols-3 lg:mt-20 lg:grid-cols-[repeat(6,auto)] lg:justify-between lg:pt-14"
        >
          {LINK_GROUPS.map(({ title, links }) => (
            <div key={title} className="space-y-3">
              <h3 className="font-display font-semibold">{title}</h3>
              <ul className={`text-[0.9375rem] ${SOFT}`}>
                {links.map((link) => (
                  <li key={link.label}>
                    <FooterLink {...link} className={`inline-block py-1.5 ${LINK_CLASS}`} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={`mt-14 flex flex-col gap-5 text-sm sm:flex-row sm:items-center sm:justify-between lg:mt-16 ${SOFT}`}>
          <MedialaneLogoFull width={162} height={28} />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <p>© {new Date().getFullYear()} Medialane DAO</p>
            <FooterLink href={TERMS_URL} label="Terms" />
            <FooterLink href={PRIVACY_URL} label="Privacy" />
          </div>
        </div>
      </div>
    </footer>
  );
}
