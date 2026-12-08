import { notFound } from "next/navigation";

import { NichePageView } from "@/features/marketing/components/niche-page-view";
import { nichePages } from "@/features/marketing/content/niche-pages";
import { localeFromParam } from "@/features/marketing/i18n/config";
import { getMarketingMetadata } from "@/features/marketing/seo";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { lang } = await params;
  const locale = localeFromParam(lang);
  if (locale !== "en") return {};
  const copy = nichePages.en.rescue;
  return getMarketingMetadata("en", {
    title: copy.title,
    description: copy.description,
    pathKey: "rescue",
  });
}

export default async function Page({ params }: { params: Params }) {
  const { lang } = await params;
  if (localeFromParam(lang) !== "en") notFound();
  return <NichePageView locale="en" copy={nichePages.en.rescue} />;
}
