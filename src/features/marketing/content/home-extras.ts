import type { Locale } from "@/features/marketing/localizations";

export type HomeExtras = {
  diagnosis: {
    index: string;
    title: string;
    body: string;
    points: string[];
    cta: string;
  };
  audience: {
    index: string;
    title: string;
    intro: string;
    profiles: { title: string; body: string }[];
  };
  team: {
    index: string;
    title: string;
    members: {
      name: string;
      role: string;
      blurb?: string;
      photo?: { src: string; alt: string; width: number; height: number };
      linkedin?: string;
      github?: string;
    }[];
  };
  pricing: {
    index: string;
    title: string;
    intro: string;
    packages: {
      name: string;
      fromLabel: string;
      includes: string[];
    }[];
  };
  notFound: {
    title: string;
    body: string;
    home: string;
    contact: string;
  };
  workFilters: {
    all: string;
    nuevo: string;
    rescate: string;
    rediseno: string;
    caseStudy: string;
  };
  formExtras: {
    budget: string;
    budgetPlaceholder: string;
    budgetOptions: { value: string; label: string }[];
    timeline: string;
    timelinePlaceholder: string;
    timelineOptions: { value: string; label: string }[];
  };
};

/** Supplemental home/conversion copy. TODO markers = pending business approval. */
export const homeExtras: Record<Locale, HomeExtras> = {
  es: {
    diagnosis: {
      index: "05b / Diagnóstico",
      // TODO: aprobar oferta de entrada
      title: "TODO: Diagnóstico de 30 minutos",
      body: "TODO: Una conversación corta para revisar un sitio, app o sistema existente y salir con próximos pasos claros — sin compromiso de build.",
      points: [
        "TODO: Qué está bloqueando hoy (técnico u operativo).",
        "TODO: Qué vale la pena arreglar, rescatar o rediseñar primero.",
        "TODO: Un orden de trabajo realista para la siguiente etapa.",
      ],
      cta: "TODO: Agendar diagnóstico",
    },
    audience: {
      index: "01b / Para quién",
      title: "TODO: Para quién es A23 Labs",
      intro: "TODO: Tres perfiles con los que solemos trabajar.",
      profiles: [
        {
          title: "TODO: Negocio con un sistema abandonado",
          body: "TODO: El software crítico sigue en pie, pero ya no hay quien lo mantenga.",
        },
        {
          title: "TODO: Operación por WhatsApp y hojas de cálculo",
          body: "TODO: El trabajo corre, pero se copia a mano entre chats, tablas y recordatorios.",
        },
        {
          title: "TODO: Equipo con un sitio que ya no los representa",
          body: "TODO: La marca o el producto avanzó; la web o la app se quedó atrás.",
        },
      ],
    },
    team: {
      index: "08 / Equipo",
      title: "TODO: Quién está detrás",
      // Empty → section not rendered. TODO: add real people when approved.
      members: [],
    },
    pricing: {
      index: "09 / Paquetes",
      title: "TODO: Rangos orientativos",
      intro: "TODO: Sin cifras hasta que el estudio las publique.",
      // Empty → section not rendered.
      packages: [],
    },
    notFound: {
      title: "Página no encontrada",
      body: "Esa ruta no existe o se movió. Vuelve al inicio o escribe para contar qué buscabas.",
      home: "Ir al inicio",
      contact: "Contacto",
    },
    workFilters: {
      all: "Todos",
      nuevo: "Nuevo",
      rescate: "Rescate",
      rediseno: "Rediseño",
      caseStudy: "Ver caso",
    },
    formExtras: {
      budget: "Presupuesto aproximado (opcional)",
      budgetPlaceholder: "Selecciona",
      // TODO: el equipo define rangos reales
      budgetOptions: [
        { value: "na", label: "TODO: Prefiero no decir" },
        { value: "xs", label: "TODO: Menos de un rango A" },
        { value: "sm", label: "TODO: Rango A–B" },
        { value: "md", label: "TODO: Rango B–C" },
        { value: "lg", label: "TODO: Más de un rango C" },
      ],
      timeline: "Plazo (opcional)",
      timelinePlaceholder: "Selecciona",
      timelineOptions: [
        { value: "na", label: "TODO: Sin plazo fijo" },
        { value: "soon", label: "TODO: En las próximas semanas" },
        { value: "quarter", label: "TODO: Este trimestre" },
        { value: "later", label: "TODO: Más adelante / explorando" },
      ],
    },
  },
  en: {
    diagnosis: {
      index: "05b / Diagnosis",
      title: "TODO: 30-minute diagnosis",
      body: "TODO: A short conversation to review an existing site, app, or system and leave with clear next steps — no build commitment.",
      points: [
        "TODO: What is blocking you today (technical or operational).",
        "TODO: What is worth fixing, rescuing, or redesigning first.",
        "TODO: A realistic order of work for the next stage.",
      ],
      cta: "TODO: Book a diagnosis",
    },
    audience: {
      index: "01b / Who it's for",
      title: "TODO: Who A23 Labs is for",
      intro: "TODO: Three profiles we often work with.",
      profiles: [
        {
          title: "TODO: Business with an abandoned system",
          body: "TODO: Critical software still runs, but nobody maintains it.",
        },
        {
          title: "TODO: Ops on WhatsApp and spreadsheets",
          body: "TODO: Work moves, but people copy it by hand across chats and tables.",
        },
        {
          title: "TODO: Team with a site that no longer represents them",
          body: "TODO: Brand or product moved on; the site or app did not.",
        },
      ],
    },
    team: {
      index: "08 / Team",
      title: "TODO: Who's behind it",
      members: [],
    },
    pricing: {
      index: "09 / Packages",
      title: "TODO: Orientative ranges",
      intro: "TODO: No figures until the studio publishes them.",
      packages: [],
    },
    notFound: {
      title: "Page not found",
      body: "That route does not exist or moved. Head home or tell us what you were looking for.",
      home: "Back home",
      contact: "Contact",
    },
    workFilters: {
      all: "All",
      nuevo: "New",
      rescate: "Rescue",
      rediseno: "Redesign",
      caseStudy: "View case",
    },
    formExtras: {
      budget: "Approximate budget (optional)",
      budgetPlaceholder: "Select",
      budgetOptions: [
        { value: "na", label: "TODO: Prefer not to say" },
        { value: "xs", label: "TODO: Below range A" },
        { value: "sm", label: "TODO: Range A–B" },
        { value: "md", label: "TODO: Range B–C" },
        { value: "lg", label: "TODO: Above range C" },
      ],
      timeline: "Timeline (optional)",
      timelinePlaceholder: "Select",
      timelineOptions: [
        { value: "na", label: "TODO: No fixed timeline" },
        { value: "soon", label: "TODO: In the coming weeks" },
        { value: "quarter", label: "TODO: This quarter" },
        { value: "later", label: "TODO: Later / exploring" },
      ],
    },
  },
};
