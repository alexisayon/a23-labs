import type { Locale } from "@/features/marketing/localizations";
import type { AppPathKey } from "@/features/marketing/i18n/config";

export type NichePageKey = "rescue" | "redesign";

export type NicheFaq = { question: string; answer: string };

export type NicheCopy = {
  pathKey: AppPathKey;
  title: string;
  description: string;
  problemTitle: string;
  problemBody: string;
  whatTitle: string;
  whatItems: string[];
  processTitle: string;
  processItems: string[];
  faqTitle: string;
  faqs: NicheFaq[];
  ctaTitle: string;
  ctaBody: string;
  ctaLabel: string;
};

/**
 * Draft niche-page copy. Every string is a proposal for human review (TODO).
 * No invented metrics or promises.
 */
export const nichePages: Record<Locale, Record<NichePageKey, NicheCopy>> = {
  es: {
    rescue: {
      pathKey: "rescue",
      // TODO: revisión humana del copy
      title: "TODO: Rescate de software sin soporte",
      description:
        "TODO: Retomamos programas, apps y sitios que ya nadie mantiene — para entenderlos, ponerlos al día y dejarlos otra vez listos para operar.",
      problemTitle: "TODO: Cuando el sistema sigue, pero el soporte no",
      problemBody:
        "TODO: Un proveedor se fue, el código envejeció o nadie en el equipo se atreve a tocarlo. El negocio depende de él igual.",
      whatTitle: "TODO: Qué revisamos y qué reconstruimos",
      whatItems: [
        "TODO: Inventario del estado actual (código, hosting, accesos, dependencias).",
        "TODO: Riesgos claros: seguridad, datos, piezas que ya no reciben parches.",
        "TODO: Plan de estabilización y, si hace falta, reconstrucción por etapas.",
      ],
      processTitle: "TODO: Cómo suele avanzar un rescate",
      processItems: [
        "TODO: Diagnóstico — qué hay, qué duele, qué no se puede romper.",
        "TODO: Estabilización — backups, accesos, parches urgentes.",
        "TODO: Modernización — actualizar o reescribir por módulos.",
        "TODO: Entrega operable — documentación y siguiente cuidado.",
      ],
      faqTitle: "TODO: Preguntas frecuentes",
      faqs: [
        {
          question: "TODO: ¿Pueden trabajar sin el equipo original?",
          answer:
            "TODO: Sí, partimos de lo que exista (código, backups, cuentas). Si falta algo, lo marcamos como riesgo en el diagnóstico.",
        },
        {
          question: "TODO: ¿Siempre hay que reescribir todo?",
          answer:
            "TODO: No. A veces basta estabilizar y actualizar. La reescritura entra cuando el riesgo o el costo de mantener lo viejo es mayor.",
        },
      ],
      ctaTitle: "TODO: Empieza con un diagnóstico",
      ctaBody:
        "TODO: Una conversación de 30 minutos para ver el estado del sistema y los siguientes pasos posibles.",
      ctaLabel: "TODO: Agendar diagnóstico",
    },
    redesign: {
      pathKey: "redesign",
      title: "TODO: Rediseño de sitios y apps",
      description:
        "TODO: Rehacemos interfaces y sitios que siguen en línea con texto de relleno, enlaces caídos o una cara que ya no representa al negocio.",
      problemTitle: "TODO: En línea, pero fuera de lugar",
      problemBody:
        "TODO: El producto o la marca ya cambió; la web o la app no. Pierde claridad, confianza y conversiones sin que nadie lo haya medido del todo.",
      whatTitle: "TODO: Qué incluye un rediseño con nosotros",
      whatItems: [
        "TODO: Clarificar el trabajo que la interfaz debe terminar.",
        "TODO: Nueva estructura, tipografía y componentes alineados a la marca.",
        "TODO: Implementación mantenible y lista para buscadores y agentes.",
      ],
      processTitle: "TODO: Camino resumido",
      processItems: [
        "TODO: Auditoría de contenido y flujos.",
        "TODO: Dirección visual y prototipo.",
        "TODO: Build e integración.",
        "TODO: Lanzamiento y ajustes tempranos.",
      ],
      faqTitle: "TODO: Preguntas frecuentes",
      faqs: [
        {
          question: "TODO: ¿Rediseñan solo lo visual?",
          answer:
            "TODO: No. El rediseño incluye estructura, contenido crítico y la implementación. Un tema bonito sobre flujos rotos no alcanza.",
        },
        {
          question: "TODO: ¿Pueden partir de un sitio existente?",
          answer:
            "TODO: Sí. Conservamos lo que funciona (CMS, datos, URLs) cuando tiene sentido y reemplazamos lo que estorba.",
        },
      ],
      ctaTitle: "TODO: Revisa tu sitio o app con nosotros",
      ctaBody:
        "TODO: Diagnóstico breve para ver qué conviene rediseñar primero.",
      ctaLabel: "TODO: Agendar diagnóstico",
    },
  },
  en: {
    rescue: {
      pathKey: "rescue",
      title: "TODO: Unsupported software rescue",
      description:
        "TODO: We take over programs, apps, and sites nobody maintains — to understand them, bring them current, and leave them ready to run again.",
      problemTitle: "TODO: The system still runs. Support does not.",
      problemBody:
        "TODO: A vendor left, the stack aged out, or nobody on the team will touch it. The business still depends on it.",
      whatTitle: "TODO: What we inspect and rebuild",
      whatItems: [
        "TODO: Inventory of current state (code, hosting, access, dependencies).",
        "TODO: Clear risks: security, data, unpatched pieces.",
        "TODO: Stabilization plan and staged rebuild when needed.",
      ],
      processTitle: "TODO: How a rescue usually moves",
      processItems: [
        "TODO: Diagnosis — what exists, what hurts, what cannot break.",
        "TODO: Stabilization — backups, access, urgent patches.",
        "TODO: Modernization — update or rewrite module by module.",
        "TODO: Operable handoff — docs and next care.",
      ],
      faqTitle: "TODO: FAQ",
      faqs: [
        {
          question: "TODO: Can you work without the original team?",
          answer:
            "TODO: Yes. We start from what exists (code, backups, accounts). Missing pieces are flagged as risk in the diagnosis.",
        },
        {
          question: "TODO: Do you always rewrite everything?",
          answer:
            "TODO: No. Sometimes stabilization and updates are enough. A rewrite starts when keeping the old system costs more than replacing it.",
        },
      ],
      ctaTitle: "TODO: Start with a diagnosis",
      ctaBody:
        "TODO: A 30-minute conversation to see system state and sensible next steps.",
      ctaLabel: "TODO: Book a diagnosis",
    },
    redesign: {
      pathKey: "redesign",
      title: "TODO: Website & app redesign",
      description:
        "TODO: We rebuild interfaces and sites still online with filler text, broken links, or a face that no longer represents the business.",
      problemTitle: "TODO: Live, but out of place",
      problemBody:
        "TODO: The product or brand moved on; the site or app did not. Clarity, trust, and conversion erode without a clean diagnosis.",
      whatTitle: "TODO: What a redesign includes",
      whatItems: [
        "TODO: Clarify the job the interface must finish.",
        "TODO: New structure, type, and components aligned to the brand.",
        "TODO: Maintainable build, readable to search engines and agents.",
      ],
      processTitle: "TODO: Short path",
      processItems: [
        "TODO: Content and flow audit.",
        "TODO: Visual direction and prototype.",
        "TODO: Build and integration.",
        "TODO: Launch and early fixes.",
      ],
      faqTitle: "TODO: FAQ",
      faqs: [
        {
          question: "TODO: Is this only visual?",
          answer:
            "TODO: No. Redesign covers structure, critical content, and implementation. A pretty theme on broken flows is not enough.",
        },
        {
          question: "TODO: Can you start from an existing site?",
          answer:
            "TODO: Yes. We keep what works (CMS, data, URLs) when it makes sense and replace what gets in the way.",
        },
      ],
      ctaTitle: "TODO: Review your site or app with us",
      ctaBody:
        "TODO: A short diagnosis to see what to redesign first.",
      ctaLabel: "TODO: Book a diagnosis",
    },
  },
};

export function nicheKeyFromSlug(
  locale: Locale,
  slug: string,
): NichePageKey | null {
  if (locale === "es") {
    if (slug === "rescate-de-software") return "rescue";
    if (slug === "rediseno-web") return "redesign";
  }
  if (locale === "en") {
    if (slug === "unsupported-software-rescue") return "rescue";
    if (slug === "website-app-redesign") return "redesign";
  }
  return null;
}
