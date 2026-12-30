import type { Metadata } from "next";
import { canonical } from "@/lib/seo";
import { AccountContent } from "./account-content";

export const metadata: Metadata = {
  title: "Account",
  description: "Credits, API key and spending.",
  alternates: canonical("/account"),
};

export default function AccountPage() {
  return <AccountContent />;
}
