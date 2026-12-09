import type { NavCommandGroup } from "@medialane/ui";
import {
  Home, Zap, Briefcase, Database, Ticket, Award,
  KeyRound, Wallet, Settings, Smartphone, ShieldCheck,
  BookOpen, FileText, ScrollText, Tag, Mail,
  Globe, LayoutGrid, Code2, Bot, Server,
  Search, Coins, Scale, Fingerprint, BrainCircuit, Boxes,
} from "lucide-react";

export const NAV_COMMANDS: NavCommandGroup[] = [
  {
    items: [
      { id: "home",      label: "Medialane", icon: Home,      href: "/",          keywords: ["home", "start", "programmable ip"], description: "Programmable IP provider" },
      { id: "launchpad", label: "Launchpad", icon: Zap,       href: "/launchpad", keywords: ["catalog", "tickets", "certificates", "batch"], description: "Services for catalogs and lists" },
      { id: "account",   label: "Account",   icon: Briefcase, href: "/account",   keywords: ["credits", "keys", "spend", "balance", "usage"], description: "Credits and API key" },
      { id: "pricing",   label: "Pricing",   icon: Tag,       href: "/pricing",   keywords: ["cost", "price", "credits", "rates"], description: "Credits per action" },
    ],
  },
  {
    heading: "Services",
    items: [
      { id: "tokenization-nav",   label: "Tokenization",         icon: Boxes,        href: "/tokenization",   keywords: ["register", "asset", "mint", "catalog"], description: "Works registered as assets" },
      { id: "ip-protection-nav",  label: "IP protection",        icon: Fingerprint,  href: "/ip-protection",  keywords: ["copyright", "berne", "authorship", "evidence"], description: "Evidence of authorship" },
      { id: "licensing-nav",      label: "Content licensing",    icon: Scale,        href: "/licensing",      keywords: ["license", "creative commons", "remix", "sponsorship"], description: "License terms on every asset" },
      { id: "ai-data-nav",        label: "Data for AI training", icon: BrainCircuit, href: "/ai-data",        keywords: ["ai", "dataset", "training", "policy"], description: "AI policy and data origin" },
      { id: "monetization-nav",   label: "Monetization",         icon: Coins,        href: "/monetization",   keywords: ["marketplace", "sell", "royalties", "editions", "drops"], description: "Sales, royalties and revenue services" },
      { id: "global-markets-nav", label: "Global markets",       icon: Globe,        href: "/global-markets", keywords: ["countries", "currencies", "cross-border", "near intents"], description: "Licenses and payments across borders" },
      { id: "services-nav",       label: "All services",         icon: LayoutGrid,   href: "/services",       keywords: ["registry", "standard", "actions"], description: "Every Medialane service" },
    ],
  },
  {
    heading: "Launchpad",
    items: [
      { id: "data-tokenization",   label: "Data Tokenization",   icon: Database, href: "/launchpad/data-tokenization",   keywords: ["catalog", "register", "license", "ip", "ai"], description: "Register a catalog or dataset" },
      { id: "ip-ticketing",        label: "IP Ticketing",        icon: Ticket,   href: "/launchpad/ip-ticketing",        keywords: ["event", "pass", "entry", "admission"], description: "Send tickets to a list of recipients" },
      { id: "certificate-emission", label: "Certificate Emission", icon: Award,   href: "/launchpad/certificate-emission", keywords: ["credential", "diploma", "badge", "soulbound"], description: "Send certificates to a list of recipients" },
    ],
  },
  {
    heading: "Build",
    items: [
      { id: "developers-nav", label: "Developers", icon: Code2, href: "/developers", keywords: ["api", "sdk", "integration", "build"], description: "API and SDK" },
      { id: "agents-nav",     label: "AI agents",  icon: Bot,   href: "/agents",     keywords: ["x402", "agent", "pay-per-call"], description: "Calls and payments for agents" },
    ],
  },
  {
    heading: "Medialane",
    items: [
      { id: "infrastructure-nav", label: "Open infrastructure", icon: Server, href: "/infrastructure", keywords: ["starknet", "contracts", "open source", "dao"], description: "Contracts, records and governance" },
      { id: "lookup-nav",         label: "Look up an asset",    icon: Search, href: "/lookup",         keywords: ["verify", "check", "license", "record"], description: "An asset's license and AI policy" },
      { id: "contact-nav",        label: "Contact",             icon: Mail,   href: "/contact",        keywords: ["talk", "partnership", "integration", "email"], description: "Write to Medialane" },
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
      { id: "docs",    label: "Docs",    icon: BookOpen,   href: "https://docs.medialane.io", keywords: ["documentation", "guide", "api", "reference"] },
      { id: "terms",   label: "Terms",   icon: FileText,   href: "https://docs.medialane.io/guidelines/terms",   keywords: ["legal", "conditions"] },
      { id: "privacy", label: "Privacy", icon: ScrollText, href: "https://docs.medialane.io/guidelines/privacy", keywords: ["legal", "data"] },
    ],
  },
];
