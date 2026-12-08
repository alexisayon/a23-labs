export const portfolioIds = ["refut", "barbex", "duocash", "bruma"] as const;
export type PortfolioId = (typeof portfolioIds)[number];

export type Locale = "es" | "en";

export type WorkScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type WorkProject = {
  id: PortfolioId;
  index: string;
  kicker: string;
  title: string;
  body: string;
  roles: string[];
  stack: string;
  /** Public product URL when available */
  href?: string;
  /**
   * TODO: one-line outcome / impact when the team approves real copy.
   * Leave undefined until then — UI hides the row.
   */
  resultLine?: string;
  /**
   * TODO: add real screenshots under /public/work/<id>/ when assets exist.
   * Leave undefined to keep the abstract diagram fallback.
   */
  screenshots?: {
    desktop?: WorkScreenshot;
    mobile?: WorkScreenshot;
  };
};

export type Dictionary = {
  brand: {
    name: string;
    tagline: string;
    documentTitle: string;
  };
  a11y: {
    skip: string;
    primaryNav: string;
    mobileNav: string;
    footerNav: string;
    language: string;
    opensNewTab: string;
    required: string;
  };
  nav: {
    menu: string;
    close: string;
    items: { href: string; label: string }[];
  };
  hero: {
    eyebrow: string;
    headline: [string, string, string];
    /** Short lead for the first viewport. TODO: team review. */
    description: string;
    /** Differentiator callout. TODO: team review. */
    highlight: string;
    primary: string;
    secondary: string;
    disciplines: string[];
    secondaryLine: string;
    figure: string;
  };
  work: {
    index: string;
    title: string;
    /** TODO: team to approve final intro line. */
    intro: string;
    role: string;
    visit: string;
    visitNamed: string;
    privateLabel: string;
    resultLabel: string;
    projects: WorkProject[];
  };
  services: {
    index: string;
    title: string;
    items: { index: string; title: string; body: string }[];
  };
  approach: {
    index: string;
    title: string;
    body: string;
    principles: { index: string; title: string; body: string }[];
  };
  process: {
    index: string;
    title: string;
    intro: string;
    deliverableLabel: string;
    typicalDurationLabel: string;
    steps: {
      index: string;
      title: string;
      body: string;
      /** Optional — shown only when set. TODO: approve real deliverables. */
      deliverable?: string;
      /** Optional — shown only when set. TODO: approve real durations. */
      typicalDuration?: string;
    }[];
  };
  faq: {
    index: string;
    title: string;
    items: { question: string; answer: string; todo?: boolean }[];
  };
  contact: {
    index: string;
    title: string;
    body: string;
    replyExpectation: string;
    channelsLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    channelsTodo: string;
  };
  form: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    interest: string;
    interestPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    honeypot: string;
    requiredMark: string;
    privacyBefore: string;
    privacyLink: string;
    privacyAfter: string;
    interests: {
      value:
        | "product"
        | "web"
        | "automation"
        | "existing"
        | "redesign"
        | "diagnosis"
        | "unsure";
      label: string;
    }[];
    submit: string;
    sending: string;
    sent: string;
    sentTitle: string;
    sentDetail: string;
    another: string;
    errors: {
      name: string;
      email: string;
      interest: string;
      message: string;
      check: string;
    };
    deliveryClosed: string;
    sendFailed: string;
  };
  footer: {
    inquiries: string;
    start: string;
    note: string;
    login: string;
    privacy: string;
    email: string;
    whatsapp: string;
  };
  privacy: {
    title: string;
    updated: string;
    body: string[];
  };
};

const navigation = [
  { href: "#work", id: "work" },
  { href: "#services", id: "services" },
  { href: "#approach", id: "approach" },
  { href: "#process", id: "process" },
  { href: "#faq", id: "faq" },
  { href: "#contact", id: "contact" },
] as const;

const sharedProjectsMeta: Pick<
  WorkProject,
  "id" | "index" | "screenshots" | "resultLine" | "href"
>[] = [
  {
    id: "refut",
    index: "01",
    href: "https://landing.refut.app",
    // TODO: add /public/work/refut/desktop.webp + mobile.webp with real UI captures
    screenshots: undefined,
    // TODO: approve a one-line result (e.g. bookings / confirmations) before showing
    resultLine: undefined,
  },
  {
    id: "barbex",
    index: "02",
    href: "https://barbex.mx",
    // TODO: add /public/work/barbex/desktop.webp + mobile.webp
    screenshots: undefined,
    // TODO: approve a one-line result before showing
    resultLine: undefined,
  },
  {
    id: "duocash",
    index: "03",
    // Private product — no public URL
    href: undefined,
    // TODO: add screenshots only if the product can be shown publicly
    screenshots: undefined,
    // TODO: approve a one-line result before showing
    resultLine: undefined,
  },
  {
    id: "bruma",
    index: "04",
    href: "https://www.brumaparfums.app",
    // TODO: add /public/work/bruma/desktop.webp + mobile.webp
    screenshots: undefined,
    // TODO: approve a one-line result before showing
    resultLine: undefined,
  },
];

const en = {
  brand: {
    name: "a23 labs",
    tagline: "Ideas into systems.",
    documentTitle: "A23 Labs — Ideas into systems.",
  },
  a11y: {
    skip: "Skip to content",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    footerNav: "Footer",
    language: "Change language",
    opensNewTab: "Opens in a new tab",
    required: "required",
  },
  nav: {
    menu: "Menu",
    close: "Close",
    items: [
      { href: navigation[0].href, label: "Work" },
      { href: navigation[1].href, label: "Services" },
      { href: navigation[2].href, label: "Approach" },
      { href: navigation[3].href, label: "Process" },
      { href: navigation[4].href, label: "FAQ" },
      { href: navigation[5].href, label: "Contact" },
    ],
  },
  hero: {
    eyebrow: "001 — Independent studio",
    headline: ["Ideas", "into", "systems."],
    // TODO: team review — shortened hero lead
    description:
      "We design and build digital products, web apps, and automations that move a business forward.",
    // TODO: team review — differentiator pulled out of the long paragraph
    highlight:
      "We also take over unsupported software — and redesign sites still stuck with filler text or broken links.",
    primary: "Start a project",
    secondary: "Explore our work",
    disciplines: [
      "Digital products",
      "Web applications",
      "Automations",
      "Unsupported systems",
      "Redesign",
    ],
    secondaryLine: "Built for what's next.",
    figure: "Fig. 01 — Signals resolved into a system",
  },
  work: {
    index: "02 / Work",
    title: "Selected work",
    // TODO: team to approve final intro line
    intro:
      "Systems we designed and shipped — built to run the work, not just present the brand.",
    role: "Role",
    visit: "Visit",
    visitNamed: "Visit {name} ↗",
    privateLabel: "Private product",
    resultLabel: "Result",
    projects: [
      {
        ...sharedProjectsMeta[0],
        kicker: "Amateur football",
        title: "ReFut",
        body: "An operating system for amateur football in Mexico. Field owners run bookings, fixtures, and standings. Players confirm from an installable app instead of a WhatsApp thread.",
        roles: ["Product design", "Application engineering"],
        stack: "Next.js · Firebase",
      },
      {
        ...sharedProjectsMeta[1],
        kicker: "Barbershop booking",
        title: "Barbex",
        body: "Scheduling for barbershops in the Guadalajara metro area. Clients, barbers, and shop owners each have a role, with phone sign-in and appointments in the same workspace.",
        roles: ["Product design", "Application engineering"],
        stack: "Next.js · Firebase",
      },
      {
        ...sharedProjectsMeta[2],
        kicker: "Household finance",
        title: "DuoCash",
        body: "A financial workspace for a couple: shared transactions, cards, installment plans, net worth, and goals. Amounts stay in whole cents, in Mexican pesos, for two members.",
        roles: ["Product design", "Application engineering"],
        stack: "Next.js · Firebase",
      },
      {
        ...sharedProjectsMeta[3],
        kicker: "Fragrance shop",
        title: "Bruma Parfums",
        body: "An online shop for designer fragrance, Arabic perfume, and exclusive decants. Shoppers filter the catalog, look up an Arabic dupe, and send the order through WhatsApp. A member account holds tastings and shipments.",
        roles: ["Product design", "Application engineering"],
        stack: "Vite · React · Supabase",
      },
    ],
  },
  services: {
    index: "03 / Services",
    title: "What we design and build.",
    items: [
      {
        index: "01",
        title: "Digital products",
        body: "We turn a product idea into software people can sign in to and use. That includes the interface, the account model, and the operational flows behind them, so the product is useful on day one and still understandable months later.",
      },
      {
        index: "02",
        title: "Websites and web applications",
        body: "Marketing sites and web apps with a job to do: explain the offer, take the next step, or run part of the business. Built to load quickly, stay accessible, and be straightforward to maintain.",
      },
      {
        index: "03",
        title: "Business automation systems",
        body: "We connect the tools a company already relies on — messaging, calendars, payments, and internal workflows — so routine work moves without someone copying it by hand.",
      },
      {
        index: "04",
        title: "Systems without support",
        body: "Programs, apps, and websites nobody maintains anymore. We learn how they work, bring them current, and leave them ready to run again.",
      },
      {
        index: "05",
        title: "Redesign",
        body: "Pages and applications still online with filler text, broken links, or a design that no longer holds. We rebuild the interface and the logo, and leave the site readable to a search engine and to the systems that assemble answers.",
      },
    ],
  },
  approach: {
    index: "04 / Approach",
    title: "Technology should create momentum, not complexity.",
    body: "A23 Labs is an independent studio for digital products, web applications, websites, and business automation. Most studios start from zero. Few take over the program, the app, or the site that no longer has anyone to maintain it. That work is ours too. It can look experimental. It still has to be useful.",
    principles: [
      {
        index: "01",
        title: "Thoughtful design",
        body: "The interface is part of the system. We shape it around the job a person is actually trying to finish.",
      },
      {
        index: "02",
        title: "Solid engineering",
        body: "Typed, maintainable software. Accounts, data, and integrations are designed with the product, not bolted on after.",
      },
      {
        index: "03",
        title: "Practical solutions",
        body: "We build what a business can run. The result should remove friction, not add another layer of it.",
      },
    ],
  },
  process: {
    index: "05 / Process",
    title: "Discover, design, build, evolve.",
    intro:
      "A straight path from the first conversation to a system that keeps working.",
    deliverableLabel: "Deliverable",
    typicalDurationLabel: "Typical duration",
    steps: [
      {
        index: "01",
        title: "Discover",
        body: "We map the operation: who it is for, what has to happen, and what is getting in the way.",
      },
      {
        index: "02",
        title: "Design",
        body: "We design the product and the system as one thing — structure, screens, and the path from the first action to finished work.",
      },
      {
        index: "03",
        title: "Build",
        body: "We engineer working software with clear edges: typed, maintainable, and ready to run.",
      },
      {
        index: "04",
        title: "Evolve",
        body: "After launch we stay with the system: fix what gets in the way, and extend it when the business is ready.",
      },
    ],
  },
  faq: {
    index: "06 / FAQ",
    title: "Straight answers.",
    items: [
      {
        question: "What does A23 Labs do?",
        answer:
          "We design and build digital products, web applications, websites, and business automation. We also take over unsupported software and sites, and redesign interfaces that no longer hold up.",
      },
      {
        question: "Where does A23 Labs work?",
        answer:
          "We work remotely with clients in Mexico and other markets. Recent work is tied to Guadalajara and products used across Mexico.",
      },
      {
        question: "How do I start a project?",
        answer:
          "Project inquiries go through the form on this page. We reply with scope, next steps, and a proposal when the idea fits.",
      },
      {
        question: "What kinds of systems do you build?",
        answer:
          "Products with accounts and interfaces, websites and web apps, automation that connects messaging, calendars, and payments, rescue of abandoned systems, and redesign of live products.",
      },
      {
        // TODO: approve pricing range or "from" figure before publishing
        question: "How much does a project cost?",
        answer:
          "TODO: publish an approved range or starting point (discovery → build). Until then, scope drives the estimate after the first conversation.",
        todo: true,
      },
      {
        // TODO: approve typical timelines
        question: "How long does a build take?",
        answer:
          "TODO: publish typical ranges (e.g. landing, product MVP, rescue). Timing depends on scope, integrations, and how ready the content is.",
        todo: true,
      },
      {
        // TODO: approve IP / ownership wording with legal
        question: "Who owns the code?",
        answer:
          "TODO: confirm client ownership of deliverables and any shared studio libraries in a short public statement.",
        todo: true,
      },
      {
        // TODO: approve post-launch support offer
        question: "What happens after launch?",
        answer:
          "TODO: describe support options (bugs, small iterations, retainers) once the studio locks the offer.",
        todo: true,
      },
    ],
  },
  contact: {
    index: "07 / Contact",
    title: "Have an idea worth building?",
    body: "Let’s turn it into something real.",
    replyExpectation: "We reply within 24–48 h",
    channelsLabel: "Direct channels",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    channelsTodo:
      "TODO: set NEXT_PUBLIC_CONTACT_EMAIL and NEXT_PUBLIC_WHATSAPP_URL",
  },
  form: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    interest: "What do you want to build?",
    interestPlaceholder: "Select",
    message: "The idea",
    messagePlaceholder: "A few sentences on the problem and the outcome you need",
    honeypot: "Website",
    requiredMark: "*",
    privacyBefore: "By sending, you agree to our ",
    privacyLink: "privacy notice",
    privacyAfter: ".",
    interests: [
      { value: "product", label: "Digital product" },
      { value: "web", label: "Website or web application" },
      { value: "automation", label: "Business automation" },
      { value: "existing", label: "Update something that lost its support" },
      { value: "redesign", label: "Redesign a page or an app" },
      { value: "diagnosis", label: "Diagnosis / I want a review" },
      { value: "unsure", label: "Not sure yet" },
    ],
    submit: "Send inquiry",
    sending: "Sending…",
    sent: "Sent",
    sentTitle: "We have the brief.",
    sentDetail: "It was delivered to the studio. We will reply to {email}.",
    another: "Send another",
    errors: {
      name: "Tell us your name.",
      email: "Enter a valid email.",
      interest: "Choose what you want to build.",
      message: "Share a few sentences about the work.",
      check: "Check the form and try again.",
    },
    deliveryClosed:
      "The inquiry line is not open yet, so this message was not sent.",
    sendFailed: "We couldn't send that. Please try again in a moment.",
  },
  footer: {
    inquiries: "Inquiries",
    start: "Start a project",
    note: "Project inquiries go through the form on this page.",
    login: "Client login",
    privacy: "Privacy",
    email: "Email",
    whatsapp: "WhatsApp",
  },
  privacy: {
    title: "Privacy notice",
    updated: "Last updated: TODO — legal review date",
    body: [
      "TODO: replace this placeholder with a lawyer-reviewed privacy notice for A23 Labs (a23labs.app).",
      "This page explains — at a high level — that contact-form data (name, email, project details) is used only to reply to inquiries and is not sold.",
      "TODO: list processors (e.g. Resend, hosting), retention, rights under applicable Mexican / international privacy law, and a contact for privacy requests.",
    ],
  },
} satisfies Dictionary;

const es = {
  brand: {
    name: "a23 labs",
    tagline: "Ideas en sistemas.",
    documentTitle: "A23 Labs — Ideas en sistemas.",
  },
  a11y: {
    skip: "Saltar al contenido",
    primaryNav: "Principal",
    mobileNav: "Móvil",
    footerNav: "Pie de página",
    language: "Cambiar idioma",
    opensNewTab: "Se abre en una pestaña nueva",
    required: "obligatorio",
  },
  nav: {
    menu: "Menú",
    close: "Cerrar",
    items: [
      { href: navigation[0].href, label: "Trabajo" },
      { href: navigation[1].href, label: "Servicios" },
      { href: navigation[2].href, label: "Enfoque" },
      { href: navigation[3].href, label: "Proceso" },
      { href: navigation[4].href, label: "Preguntas" },
      { href: navigation[5].href, label: "Contacto" },
    ],
  },
  hero: {
    eyebrow: "001 — Estudio independiente",
    headline: ["Ideas", "en", "sistemas."],
    // TODO: revisión del equipo — lead acortado del hero
    description:
      "Diseñamos y construimos productos digitales, apps web y automatizaciones que hacen avanzar al negocio.",
    // TODO: revisión del equipo — diferenciador sacado del párrafo largo
    highlight:
      "También retomamos software sin soporte — y rediseñamos sitios que siguen con texto de relleno o enlaces caídos.",
    primary: "Iniciar un proyecto",
    secondary: "Ver el trabajo",
    disciplines: [
      "Productos digitales",
      "Aplicaciones web",
      "Automatizaciones",
      "Sistemas sin soporte",
      "Rediseño",
    ],
    secondaryLine: "Hecho para lo que sigue.",
    figure: "Fig. 01 — Señales que se resuelven en un sistema",
  },
  work: {
    index: "02 / Trabajo",
    title: "Trabajo seleccionado",
    // TODO: el equipo debe aprobar la línea final de intro
    intro:
      "Sistemas que diseñamos y lanzamos — hechos para operar el trabajo, no solo presentar la marca.",
    role: "Rol",
    visit: "Visitar",
    visitNamed: "Visitar {name} ↗",
    privateLabel: "Producto privado",
    resultLabel: "Resultado",
    projects: [
      {
        ...sharedProjectsMeta[0],
        kicker: "Fútbol amateur",
        title: "ReFut",
        body: "Un sistema para el fútbol amateur en México. Los dueños operan reservas, jornadas y tablas. Los jugadores confirman desde una app instalable, en lugar de un hilo de WhatsApp.",
        roles: ["Diseño de producto", "Ingeniería de aplicaciones"],
        stack: "Next.js · Firebase",
      },
      {
        ...sharedProjectsMeta[1],
        kicker: "Agenda para barberías",
        title: "Barbex",
        body: "Agenda para barberías de la Zona Metropolitana de Guadalajara. Cliente, barbero y dueño tienen un rol cada uno, con acceso por teléfono y citas en el mismo espacio.",
        roles: ["Diseño de producto", "Ingeniería de aplicaciones"],
        stack: "Next.js · Firebase",
      },
      {
        ...sharedProjectsMeta[2],
        kicker: "Finanzas de pareja",
        title: "DuoCash",
        body: "Un espacio financiero para una pareja: transacciones compartidas, tarjetas, meses sin intereses, patrimonio y metas. Los montos viven en centavos enteros, en pesos mexicanos, para dos miembros.",
        roles: ["Diseño de producto", "Ingeniería de aplicaciones"],
        stack: "Next.js · Firebase",
      },
      {
        ...sharedProjectsMeta[3],
        kicker: "Perfumería",
        title: "Bruma Parfums",
        body: "Tienda en línea de perfumería de diseñador, árabe y decants exclusivos. Quien compra filtra el catálogo, busca un dupe árabe y manda el pedido por WhatsApp. La cuenta guarda catas y envíos.",
        roles: ["Diseño de producto", "Ingeniería de aplicaciones"],
        stack: "Vite · React · Supabase",
      },
    ],
  },
  services: {
    index: "03 / Servicios",
    title: "Lo que diseñamos y construimos.",
    items: [
      {
        index: "01",
        title: "Productos digitales",
        body: "Convertimos una idea de producto en software al que la gente puede entrar y usar. Eso incluye la interfaz, el modelo de cuentas y los flujos de operación, para que sirva el primer día y se entienda meses después.",
      },
      {
        index: "02",
        title: "Sitios y aplicaciones web",
        body: "Sitios y aplicaciones con un trabajo claro: explicar la oferta, dar el siguiente paso o operar una parte del negocio. Rápidos, accesibles y simples de mantener.",
      },
      {
        index: "03",
        title: "Sistemas de automatización",
        body: "Conectamos las herramientas que una empresa ya usa — mensajes, calendarios, pagos y flujos internos — para que el trabajo rutinario avance sin que alguien lo copie a mano.",
      },
      {
        index: "04",
        title: "Sistemas sin soporte",
        body: "Programas, aplicaciones y sitios que ya nadie mantiene. Los entendemos, los ponemos al día y los dejamos otra vez listos para operar.",
      },
      {
        index: "05",
        title: "Rediseño",
        body: "Páginas y aplicaciones que siguen en línea con texto de relleno, enlaces caídos o un diseño que ya no se sostiene. Rehacemos la interfaz y el logo, y dejamos el sitio legible para un buscador y para los sistemas que arman respuestas.",
      },
    ],
  },
  approach: {
    index: "04 / Enfoque",
    title: "La tecnología debe dar impulso, no complejidad.",
    body: "A23 Labs es un estudio independiente de productos digitales, aplicaciones web, sitios y automatización de negocios. La mayoría empieza de cero. Pocos retoman el programa, la app o el sitio que ya no tiene quien lo mantenga. Ese trabajo también es nuestro. Puede verse experimental. Igual tiene que ser útil.",
    principles: [
      {
        index: "01",
        title: "Diseño con criterio",
        body: "La interfaz es parte del sistema. La formamos alrededor del trabajo que una persona de verdad quiere terminar.",
      },
      {
        index: "02",
        title: "Ingeniería sólida",
        body: "Software tipado y mantenible. Cuentas, datos e integraciones se diseñan con el producto, no se pegan después.",
      },
      {
        index: "03",
        title: "Soluciones prácticas",
        body: "Construimos lo que un negocio puede operar. El resultado quita fricción, en lugar de sumar otra capa.",
      },
    ],
  },
  process: {
    index: "05 / Proceso",
    title: "Descubrir, diseñar, construir, evolucionar.",
    intro:
      "Un camino directo de la primera conversación a un sistema que sigue funcionando.",
    deliverableLabel: "Entregable",
    typicalDurationLabel: "Duración típica",
    steps: [
      {
        index: "01",
        title: "Descubrir",
        body: "Mapeamos la operación: para quién es, qué tiene que pasar y qué se está atravesando.",
      },
      {
        index: "02",
        title: "Diseñar",
        body: "Diseñamos el producto y el sistema como una sola cosa: estructura, pantallas y el camino de la primera acción al trabajo terminado.",
      },
      {
        index: "03",
        title: "Construir",
        body: "Ingeniería de software que ya funciona, con bordes claros: tipado, mantenible y listo para operar.",
      },
      {
        index: "04",
        title: "Evolucionar",
        body: "Después del lanzamiento seguimos con el sistema: corregimos lo que estorba y lo extendemos cuando el negocio está listo.",
      },
    ],
  },
  faq: {
    index: "06 / Preguntas",
    title: "Respuestas directas.",
    items: [
      {
        question: "¿Qué hace A23 Labs?",
        answer:
          "Diseñamos y construimos productos digitales, aplicaciones web, sitios y automatizaciones de negocio. También retomamos software y sitios sin soporte, y rediseñamos interfaces que ya no sostienen el negocio.",
      },
      {
        question: "¿Dónde opera A23 Labs?",
        answer:
          "Trabajamos de forma remota con clientes en México y otros mercados. Parte del trabajo reciente está ligado a Guadalajara y a productos usados en México.",
      },
      {
        question: "¿Cómo se inicia un proyecto?",
        answer:
          "Las consultas entran por el formulario de esta página. Respondemos con alcance, siguientes pasos y una propuesta cuando la idea encaja.",
      },
      {
        question: "¿Qué tipo de sistemas construyen?",
        answer:
          "Productos con cuentas e interfaces, sitios y apps web, automatizaciones que conectan mensajería, calendarios y pagos, rescate de sistemas abandonados y rediseño de productos en línea.",
      },
      {
        // TODO: aprobar rango o “desde” antes de publicar
        question: "¿Cuánto cuesta un proyecto?",
        answer:
          "TODO: publicar un rango o punto de partida aprobado (descubrimiento → build). Mientras tanto, el alcance define el estimado después de la primera conversación.",
        todo: true,
      },
      {
        // TODO: aprobar tiempos típicos
        question: "¿Cuánto tarda un desarrollo?",
        answer:
          "TODO: publicar rangos típicos (landing, MVP de producto, rescate). El tiempo depende del alcance, las integraciones y qué tan listo está el contenido.",
        todo: true,
      },
      {
        // TODO: aprobar redacción de propiedad con legal
        question: "¿De quién es el código?",
        answer:
          "TODO: confirmar en un párrafo público la propiedad del cliente sobre los entregables y cualquier librería compartida del estudio.",
        todo: true,
      },
      {
        // TODO: aprobar oferta de soporte post-lanzamiento
        question: "¿Qué pasa después del lanzamiento?",
        answer:
          "TODO: describir opciones de soporte (bugs, iteraciones pequeñas, retainer) cuando el estudio cierre la oferta.",
        todo: true,
      },
    ],
  },
  contact: {
    index: "07 / Contacto",
    title: "¿Tienes una idea que vale la pena construir?",
    body: "Vamos a volverla algo real.",
    replyExpectation: "Respondemos en 24–48 h",
    channelsLabel: "Canales directos",
    emailLabel: "Correo",
    whatsappLabel: "WhatsApp",
    channelsTodo:
      "TODO: configura NEXT_PUBLIC_CONTACT_EMAIL y NEXT_PUBLIC_WHATSAPP_URL",
  },
  form: {
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Correo",
    emailPlaceholder: "tu@empresa.com",
    interest: "¿Qué quieres construir?",
    interestPlaceholder: "Selecciona",
    message: "La idea",
    messagePlaceholder: "Unas líneas sobre el problema y el resultado que necesitas",
    honeypot: "Sitio web",
    requiredMark: "*",
    privacyBefore: "Al enviar, aceptas nuestro ",
    privacyLink: "aviso de privacidad",
    privacyAfter: ".",
    interests: [
      { value: "product", label: "Producto digital" },
      { value: "web", label: "Sitio o aplicación web" },
      { value: "automation", label: "Automatización de negocio" },
      { value: "existing", label: "Actualizar algo que se quedó sin soporte" },
      { value: "redesign", label: "Rediseñar una página o una app" },
      { value: "diagnosis", label: "Diagnóstico / Quiero una revisión" },
      { value: "unsure", label: "Aún no estoy seguro" },
    ],
    submit: "Enviar consulta",
    sending: "Enviando…",
    sent: "Enviado",
    sentTitle: "Ya tenemos el brief.",
    sentDetail: "Llegó al estudio. Responderemos a {email}.",
    another: "Enviar otro",
    errors: {
      name: "Cuéntanos tu nombre.",
      email: "Escribe un correo válido.",
      interest: "Elige qué quieres construir.",
      message: "Cuéntanos la idea en unas líneas.",
      check: "Revisa el formulario e inténtalo de nuevo.",
    },
    deliveryClosed:
      "La línea de contacto todavía no está abierta, así que este mensaje no se envió.",
    sendFailed: "No pudimos enviarlo. Inténtalo de nuevo en un momento.",
  },
  footer: {
    inquiries: "Consultas",
    start: "Iniciar un proyecto",
    note: "Las consultas de proyecto entran por el formulario de esta página.",
    login: "Acceso de clientes",
    privacy: "Privacidad",
    email: "Correo",
    whatsapp: "WhatsApp",
  },
  privacy: {
    title: "Aviso de privacidad",
    updated: "Última actualización: TODO — fecha de revisión legal",
    body: [
      "TODO: sustituir este placeholder por un aviso de privacidad revisado por alguien con conocimiento legal para A23 Labs (a23labs.app).",
      "Esta página explica — a grandes rasgos — que los datos del formulario de contacto (nombre, correo, detalles del proyecto) se usan solo para responder consultas y no se venden.",
      "TODO: listar encargados del tratamiento (p. ej. Resend, hosting), plazos de conservación, derechos bajo la ley mexicana / aplicable, y un contacto para solicitudes de privacidad.",
    ],
  },
} satisfies Dictionary;

export const localizations: Record<Locale, Dictionary> = { en, es };

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "es";
}
