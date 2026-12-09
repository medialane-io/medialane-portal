import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { HOME_DESCRIPTION, HOME_TITLE, HomePage } from "@/components/home";

export const metadata: Metadata = {
  title: { absolute: `Medialane | ${HOME_TITLE}` },
  description: HOME_DESCRIPTION,
  alternates: canonical("/"),
  ...buildSocialMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, imageAlt: "Medialane" }),
};

export default function Page() {
  return <HomePage />;
}
