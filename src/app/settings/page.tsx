import type { Metadata } from "next";
import { canonical } from "@/lib/seo";
import Content from "@/components/settings/pages/home-page";

export const metadata: Metadata = {
  title: "Settings",
  description: "Account details, approved devices and recovery.",
  alternates: canonical("/settings"),
  robots: { index: false, follow: false },
};

export default function SettingsPage() {
  return <Content />;
}
