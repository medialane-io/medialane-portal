import type { Metadata } from "next";
import { canonical } from "@/lib/seo";
import Content from "@/components/settings/pages/recovery-page";

export const metadata: Metadata = {
  title: "Recovery",
  description: "Access to the account after the loss of every device.",
  alternates: canonical("/settings/recovery"),
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Content />;
}
