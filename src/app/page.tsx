import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { HomePage } from "@/components/home";

const title = "Protect, tokenize and monetize intellectual property";
const description =
  "Register creative work with its author and license terms, then sell it or license it. Issue tickets and certificates from the Launchpad, or use the API in your own product.";

export const metadata: Metadata = {
  title: { absolute: "Medialane | Protect, tokenize and monetize intellectual property" },
  description,
  alternates: canonical("/"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane" }),
};

export default function Page() {
  return <HomePage />;
}
