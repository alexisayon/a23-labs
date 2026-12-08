import { notFound } from "next/navigation";

import { CaseStudyView } from "@/features/marketing/components/case-study-view";
import {
  caseStudyBySlug,
  caseStudyHasDetailPage,
  publishedCaseStudies,
} from "@/features/marketing/content/case-studies";
import { localeFromParam } from "@/features/marketing/i18n/config";
import { getMarketingMetadata } from "@/features/marketing/seo";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return publishedCaseStudies()
    .filter(caseStudyHasDetailPage)
    .map((study) => ({ lang: "es", slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (localeFromParam(lang) !== "es") return {};
  const study = caseStudyBySlug(slug);
  if (!study || !caseStudyHasDetailPage(study)) return {};
  return getMarketingMetadata("es", {
    title: study.title.es,
    description: study.summary?.es,
    pathKey: "workCase",
    slug,
  });
}

export default async function Page({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (localeFromParam(lang) !== "es") notFound();
  const study = caseStudyBySlug(slug);
  if (!study || !caseStudyHasDetailPage(study)) notFound();
  return <CaseStudyView locale="es" study={study} />;
}
