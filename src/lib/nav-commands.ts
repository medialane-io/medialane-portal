import type { NavCommandGroup } from "@medialane/ui";
import {
  Home, Zap, Briefcase, Database, Ticket, Award,
  KeyRound, Wallet, Settings, Smartphone, ShieldCheck,
  BookOpen, FileText, ScrollText, Tag, Mail,
  Globe, LayoutGrid, Code2, Bot, Server,
  Search, Coins, Scale, Fingerprint, BrainCircuit, Boxes, BookA,
} from "lucide-react";

export const NAV_COMMANDS: NavCommandGroup[] = [
  {
    items: [
      { id: "home",      label: "Medialane", icon: Home,      iconSrc: "/icon.png", href: "/",          keywords: ["home", "start", "programmable ip"] },
      { id: "launchpad", label: "Launchpad", icon: Zap,       href: "/launchpad", keywords: ["catalog", "tickets", "certificates", "batch"] },
      { id: "account",   label: "Account",   icon: Briefcase, href: "/account",   keywords: ["credits", "keys", "spend", "balance", "usage"] },
      { id: "pricing",   label: "Pricing",   icon: Tag,       href: "/pricing",   keywords: ["cost", "price", "credits", "rates"] },
    ],
  },
  {
    heading: "Services",
    items: [
      { id: "tokenization-nav",   label: "Tokenization",         icon: Boxes,        href: "/tokenization",   keywords: ["register", "asset", "mint", "catalog"] },
      { id: "ip-protection-nav",  label: "IP protection",        icon: Fingerprint,  href: "/ip-protection",  keywords: ["copyright", "berne", "authorship", "evidence"] },
      { id: "licensing-nav",      label: "Content licensing",    icon: Scale,        href: "/licensing",      keywords: ["license", "creative commons", "remix", "sponsorship"] },
      { id: "ai-data-nav",        label: "Data for AI training", icon: BrainCircuit, href: "/ai-data",        keywords: ["ai", "dataset", "training", "policy"] },
      { id: "monetization-nav",   label: "Monetization",         icon: Coins,        href: "/monetization",   keywords: ["marketplace", "sell", "royalties", "editions", "drops"] },
      { id: "global-markets-nav", label: "Global markets",       icon: Globe,        href: "/global-markets", keywords: ["onchain", "digital assets", "marketplace", "trade", "censorship resistant"] },
      { id: "services-nav",       label: "All services",         icon: LayoutGrid,   href: "/services",       keywords: ["registry", "standard", "actions"] },
    ],
  },
  {
    heading: "Launchpad",
    items: [
      { id: "data-tokenization",   label: "Data Tokenization",   icon: Database, href: "/launchpad/data-tokenization",   keywords: ["catalog", "register", "license", "ip", "ai"] },
      { id: "ip-ticketing",        label: "IP Ticketing",        icon: Ticket,   href: "/launchpad/ip-ticketing",        keywords: ["event", "pass", "entry", "admission"] },
      { id: "certificate-emission", label: "Certificate Emission", icon: Award,   href: "/launchpad/certificate-emission", keywords: ["credential", "diploma", "badge", "soulbound"] },
    ],
  },
  {
    heading: "Build",
    items: [
      { id: "developers-nav", label: "Developers", icon: Code2, href: "/developers", keywords: ["api", "sdk", "integration", "build"] },
      { id: "agents-nav",     label: "AI agents",  icon: Bot,   href: "/agents",     keywords: ["x402", "agent", "pay-per-call"] },
    ],
  },
  {
    heading: "Medialane",
    items: [
      { id: "infrastructure-nav", label: "Open infrastructure", icon: Server, href: "/infrastructure", keywords: ["services", "api", "protocols", "open source", "dao"] },
      { id: "lookup-nav",         label: "Look up an asset",    icon: Search, href: "/lookup",         keywords: ["verify", "check", "license", "record"] },
      { id: "contact-nav",        label: "Contact",             icon: Mail,   href: "/contact",        keywords: ["talk", "partnership", "integration", "email"] },
    ],
  },
  {
    heading: "Account",
    items: [
      { id: "credits",  label: "Credits",   icon: Wallet,      href: "/account#add-credits", keywords: ["balance", "top up", "buy", "usdc"] },
      { id: "keys",     label: "API keys",  icon: KeyRound,    href: "/account",           keywords: ["key", "token", "developer", "agent"] },
      { id: "settings", label: "Settings",  icon: Settings,    href: "/settings",          keywords: ["email", "wallet", "account"] },
      { id: "devices",  label: "Devices",   icon: Smartphone,  href: "/settings/devices",  keywords: ["pair", "link", "phone", "laptop"] },
      { id: "recover",  label: "Recovery",  icon: ShieldCheck, href: "/settings/recovery", keywords: ["guardian", "lost", "restore", "recovery key"] },
    ],
  },
  {
    heading: "Learn",
    items: [
      { id: "glossary", label: "Glossary", icon: BookA,     href: "/glossary", keywords: ["terms", "definitions", "what is", "meaning"] },
      { id: "docs",    label: "Docs",    icon: BookOpen,   href: "https://docs.medialane.io", keywords: ["documentation", "guide", "api", "reference"] },
      { id: "terms",   label: "Terms",   icon: FileText,   href: "https://docs.medialane.io/guidelines/terms",   keywords: ["legal", "conditions"] },
      { id: "privacy", label: "Privacy", icon: ScrollText, href: "https://docs.medialane.io/guidelines/privacy", keywords: ["legal", "data"] },
    ],
  },
];
