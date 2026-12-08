import type { Locale, PortfolioId } from "@/features/marketing/localizations";

export type CaseStudyType = "nuevo" | "rescate" | "rediseno";

export type CaseStudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  /** Links a published case to a portfolio card when set. */
  projectId?: PortfolioId;
  slug: string;
  type: CaseStudyType;
  /** When false, hidden from production listings and routes. */
  published: boolean;
  /** Draft for the team — never invent real results. */
  placeholder?: boolean;
  title: Record<Locale, string>;
  summary?: Record<Locale, string>;
  problem?: Record<Locale, string>;
  decisions?: Record<Locale, string>;
  result?: Record<Locale, string>;
  stack?: string;
  externalUrl?: string;
  gallery?: CaseStudyImage[];
};

/**
 * Case-study content. Leave narrative fields undefined until real copy exists.
 * Cards link to `/[lang]/trabajo|work/[slug]` only when published and detail-ready.
 */
export const caseStudies: CaseStudy[] = [
  {
    projectId: "refut",
    slug: "refut",
    type: "nuevo",
    published: true,
    title: { es: "ReFut", en: "ReFut" },
    summary: {
      es: "Sistema operativo para fútbol amateur en México.",
      en: "Operating system for amateur football in Mexico.",
    },
    // TODO: approve problem / decisions / result narrative
    problem: undefined,
    decisions: undefined,
    result: undefined,
    stack: "Next.js · Firebase",
    externalUrl: "https://landing.refut.app",
    gallery: undefined,
  },
  {
    projectId: "barbex",
    slug: "barbex",
    type: "nuevo",
    published: true,
    title: { es: "Barbex", en: "Barbex" },
    summary: {
      es: "Agenda para barberías en la Zona Metropolitana de Guadalajara.",
      en: "Scheduling for barbershops in the Guadalajara metro area.",
    },
    problem: undefined,
    decisions: undefined,
    result: undefined,
    stack: "Next.js · Firebase",
    externalUrl: "https://barbex.mx",
    gallery: undefined,
  },
  {
    projectId: "duocash",
    slug: "duocash",
    type: "nuevo",
    published: true,
    title: { es: "DuoCash", en: "DuoCash" },
    summary: {
      es: "Espacio financiero para una pareja en pesos mexicanos.",
      en: "Financial workspace for a couple in Mexican pesos.",
    },
    problem: undefined,
    decisions: undefined,
    result: undefined,
    stack: "Next.js · Firebase",
    gallery: undefined,
  },
  {
    projectId: "bruma",
    slug: "bruma",
    type: "nuevo",
    published: true,
    title: { es: "Bruma Parfums", en: "Bruma Parfums" },
    summary: {
      es: "Tienda en línea de perfumería con pedido por WhatsApp.",
      en: "Online fragrance shop with WhatsApp checkout.",
    },
    problem: undefined,
    decisions: undefined,
    result: undefined,
    stack: "Vite · React · Supabase",
    externalUrl: "https://www.brumaparfums.app",
    gallery: undefined,
  },
  {
    // PLACEHOLDER — not published. Shows where a rescue case would live.
    slug: "ejemplo-rescate",
    type: "rescate",
    published: false,
    placeholder: true,
    title: {
      es: "TODO: Caso de rescate (placeholder)",
      en: "TODO: Rescue case (placeholder)",
    },
    summary: {
      es: "TODO: pegar aquí el caso real de un sistema retomado sin soporte.",
      en: "TODO: paste a real unsupported-system rescue case here.",
    },
    problem: {
      es: "TODO: describir el estado del sistema al llegar.",
      en: "TODO: describe the system state on arrival.",
    },
    decisions: {
      es: "TODO: decisiones de diseño e ingeniería.",
      en: "TODO: design and engineering decisions.",
    },
    result: {
      es: "TODO: resultado verificable — sin cifras inventadas.",
      en: "TODO: verifiable outcome — no invented metrics.",
    },
    stack: "TODO",
    gallery: undefined,
  },
];

export function publishedCaseStudies() {
  return caseStudies.filter((item) => item.published && !item.placeholder);
}

export function caseStudyBySlug(
  slug: string,
  opts?: { includeDrafts?: boolean },
) {
  return caseStudies.find((item) => {
    if (item.slug !== slug) return false;
    if (opts?.includeDrafts) return true;
    return item.published && !item.placeholder;
  });
}

export function caseStudyHasDetailPage(study: CaseStudy) {
  return Boolean(
    study.published &&
      !study.placeholder &&
      (study.summary || study.problem || study.decisions || study.result),
  );
}

export function caseTypeForProject(id: PortfolioId): CaseStudyType {
  return (
    publishedCaseStudies().find((item) => item.projectId === id)?.type ??
    "nuevo"
  );
}

export function caseStudyForProject(id: PortfolioId) {
  return publishedCaseStudies().find((item) => item.projectId === id);
}
