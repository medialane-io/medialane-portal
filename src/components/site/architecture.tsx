import { AppWindow, Bot, Boxes, Database, FileSearch, KeyRound, ListTree, Rocket, Send, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import type { Hue } from "./visuals";

/* How Medialane fits together: clients call the API and SDK, the owner's wallet signs, contracts and storage keep the record, events flow back. */

const hueVar = (hue: Hue) => ({ "--h": `var(--brand-${hue})` }) as CSSProperties;

const CLIENTS: { icon: LucideIcon; hue: Hue; title: string; note: string }[] = [
  { icon: AppWindow, hue: "blue", title: "Medialane apps", note: "medialane.io and the Dapp" },
  { icon: Rocket, hue: "purple", title: "Launchpad", note: "Catalogs and lists" },
  { icon: Boxes, hue: "maeve", title: "Partner products", note: "Web, mobile, CMS plugins" },
  { icon: Bot, hue: "rose", title: "AI agents", note: "Own wallet and credits" },
];

const MODULES: { icon: LucideIcon; title: string; note: string }[] = [
  { icon: ListTree, title: "Service registry", note: "Every service and its actions" },
  { icon: FileSearch, title: "Records and search", note: "Assets, licenses, orders, activity" },
  { icon: Send, title: "Prepared actions", note: "Mints, listings, offers, purchases" },
  { icon: KeyRound, title: "Keys and credits", note: "Access and pay-per-call billing" },
];

function Connector({ down, up }: { down: string; up?: string }) {
  return (
    <div aria-hidden className={`flex ${up ? "justify-around" : "justify-center"} py-2`}>
      {[{ label: down, arrow: "↓" }, ...(up ? [{ label: up, arrow: "↑" }] : [])].map((item) => (
        <div key={item.label} className="flex flex-col items-center">
          <span className="h-5 w-px bg-foreground/20" />
          <span className="flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-semibold text-foreground/60">
            <span className="text-[hsl(var(--brand-blue))]">{item.arrow}</span>
            {item.label}
          </span>
          <span className="h-5 w-px bg-foreground/20" />
        </div>
      ))}
    </div>
  );
}

export function Architecture() {
  return (
    <figure aria-label="Medialane architecture" className="surface p-5 sm:p-8 lg:p-10">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground/50">Apps and clients</p>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {CLIENTS.map(({ icon: Icon, hue, title, note }) => (
          <li key={title} style={hueVar(hue)} className="flex items-center gap-3 rounded-2xl bg-background p-4">
            <span aria-hidden className="icon-tile h-10 w-10 [&_svg]:h-5 [&_svg]:w-5">
              <Icon strokeWidth={2} />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-[0.975rem] font-semibold text-foreground">{title}</span>
              <span className="block truncate text-xs text-foreground/55">{note}</span>
            </span>
          </li>
        ))}
      </ul>

      <Connector down="Requests with an API key or the SDK" />

      <div className="scene-hero on-dark rounded-[1.5rem] p-5 sm:p-7">
        <p className="font-display text-xl font-semibold sm:text-2xl">Medialane API and SDK</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {MODULES.map(({ icon: Icon, title, note }) => (
            <li key={title} className="rounded-xl bg-white/[0.08] p-4">
              <Icon aria-hidden className="h-5 w-5 text-white/80" strokeWidth={2} />
              <p className="mt-2 text-[0.9375rem] font-semibold">{title}</p>
              <p className="mt-0.5 text-xs leading-snug text-white/65">{note}</p>
            </li>
          ))}
        </ul>
      </div>

      <Connector down="Prepared action" up="Indexed events" />

      <div style={hueVar("purple")} className="flex items-center gap-4 rounded-2xl bg-background p-4 sm:p-5">
        <span aria-hidden className="icon-tile h-10 w-10 [&_svg]:h-5 [&_svg]:w-5">
          <Wallet strokeWidth={2} />
        </span>
        <span>
          <span className="block font-display text-[0.975rem] font-semibold text-foreground">Owner&apos;s wallet</span>
          <span className="block text-sm text-foreground/60">Approves and signs every action. Medialane never holds assets or funds.</span>
        </span>
      </div>

      <Connector down="Signed transaction" />

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { icon: ShieldCheck, hue: "blue" as Hue, title: "Smart contracts on public blockchains", note: "Registration, marketplace, editions, drops, clubs, tickets, sponsorship and coins." },
          { icon: Database, hue: "maeve" as Hue, title: "Decentralized storage", note: "Files and records, addressed by their content so they cannot change." },
        ].map(({ icon: Icon, hue, title, note }) => (
          <div key={title} style={hueVar(hue)} className="flex items-start gap-4 rounded-2xl bg-background p-4 sm:p-5">
            <span aria-hidden className="icon-tile h-10 w-10 [&_svg]:h-5 [&_svg]:w-5">
              <Icon strokeWidth={2} />
            </span>
            <span>
              <span className="block font-display text-[0.975rem] font-semibold text-foreground">{title}</span>
              <span className="block text-sm leading-snug text-foreground/60">{note}</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 text-center text-sm text-foreground/55">
        Every app, partner and agent uses the same API. The public record on the blockchain is the source of truth, and the API is rebuilt from it.
      </figcaption>
    </figure>
  );
}
