import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://migrataxsolutions.com",
    defaultLocale: "es",
  },
  business: {
    name: "Migratax Solutions",
    legalName: "Migratax Solutions LLC",
    logoText: "Migratax",
    logo: "/migratax-logo.jpg",
    phone: "(786) 307-1768",
    whatsapp: "17863071768",
    email: "Migrataxsolutionsllc@gmail.com",
    address: "Florida, Estados Unidos",
    instagram: "migratax_solutions",
    facebook: "migrataxsolutions",
    hours: {
      es: "Atención con cita previa",
      en: "By appointment",
    },
  },
  brand: {
    headingFont: "Playfair Display",
    bodyFont: "Source Sans 3",
  },
  sections: ["hero", "offerings", "clients", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Asesoría migratoria, fiscal y legal",
      en: "Immigration, tax & legal advice",
    },
    title: {
      es: "Construí tu futuro en Estados Unidos, sin errores legales",
      en: "Build your future in the U.S., with no legal missteps",
    },
    subtitle: {
      es: "Te guiamos paso a paso en tu proceso migratorio, tus impuestos y tus trámites legales. Todo en un solo lugar, con asesoría experta y de confianza.",
      en: "We guide you step by step through your immigration process, your taxes and your legal paperwork. Everything in one place, with expert advice you can trust.",
    },
    ctaText: {
      es: "Agendá tu consulta",
      en: "Book your consultation",
    },
    backgroundImage: "/hero-ana.png",
  },
  offerings: {
    kind: "services",
    title: {
      es: "Todo lo que necesitás, en un solo lugar",
      en: "Everything you need, in one place",
    },
    subtitle: {
      es: "Tres áreas de servicio para establecerte, proteger a tu familia y hacer crecer tu patrimonio.",
      en: "Three service areas to settle in, protect your family and grow your assets.",
    },
    items: [
      {
        icon: "immigration",
        name: { es: "Inmigración", en: "Immigration" },
        description: {
          es: "Te acompañamos en cada etapa de tu proceso migratorio, con la guía correcta de principio a fin.",
          en: "We walk you through every stage of your immigration process, with the right guidance from start to finish.",
        },
        features: {
          es: [
            "Ajuste de Estatus",
            "Asilo",
            "Peticiones Familiares",
            "Visas",
            "Perdones",
            "Ciudadanía americana",
          ],
          en: [
            "Adjustment of Status",
            "Asylum",
            "Family Petitions",
            "Visas",
            "Waivers",
            "U.S. Citizenship",
          ],
        },
      },
      {
        icon: "taxes",
        name: { es: "Taxes y Corporativo", en: "Taxes & Corporate" },
        description: {
          es: "Como Agentes Certificados por el IRS (CAA), garantizamos precisión y respaldo en cada trámite.",
          en: "As IRS Certified Acceptance Agents (CAA), we guarantee precision and backing in every filing.",
        },
        features: {
          es: [
            "Preparación de impuestos",
            "Tramitación de número ITIN",
            "Creación de empresa (LLC)",
            "Gestión de Payroll",
          ],
          en: [
            "Tax preparation",
            "ITIN number processing",
            "Company formation (LLC)",
            "Payroll management",
          ],
        },
      },
      {
        icon: "notary",
        name: { es: "Notaría y Servicios Legales", en: "Notary & Legal Services" },
        description: {
          es: "Validamos tus documentos con total validez oficial en el estado de Florida.",
          en: "We validate your documents with full official standing in the state of Florida.",
        },
        features: {
          es: [
            "Traducciones certificadas",
            "Trámites de pasaportes",
            "Cartas juradas",
            "Casamientos oficiales",
          ],
          en: [
            "Certified translations",
            "Passport paperwork",
            "Sworn statements",
            "Official weddings",
          ],
        },
      },
    ],
  },
  clients: {
    eyebrow: {
      es: "Historias reales",
      en: "Real stories",
    },
    title: {
      es: "Sueños que ya son realidad",
      en: "Dreams that came true",
    },
    subtitle: {
      es: "Familias que hoy celebran su nuevo comienzo en Estados Unidos, acompañadas paso a paso.",
      en: "Families who celebrate their new beginning in the U.S., guided every step of the way.",
    },
    stories: [
      {
        image: "/cliente-1.png",
        caption: { es: "Ciudadanía aprobada", en: "Citizenship approved" },
      },
      {
        image: "/cliente-2.png",
        caption: { es: "Ciudadanía aprobada", en: "Citizenship approved" },
      },
      {
        image: "/cliente-3.png",
        caption: { es: "Caso aprobado", en: "Case approved" },
      },
      {
        image: "/cliente-4.png",
        caption: { es: "Orgullosa de su logro", en: "Proud of her milestone" },
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Quién te acompaña",
      en: "Who guides you",
    },
    title: {
      es: "Ana Calderón, tu aliada en cada trámite",
      en: "Ana Calderón, your ally in every step",
    },
    body: {
      es: [
        "Migratax Solutions nació de una certeza: nadie debería enfrentar solo la incertidumbre de migrar, declarar impuestos o validar documentos en un país nuevo. Ana Calderón reunió en un mismo equipo la experiencia migratoria, fiscal y legal que las familias realmente necesitan.",
        "Como Agentes Certificados por el IRS (CAA), trabajamos con precisión y cercanía: te explicamos cada paso, cuidamos cada detalle y protegemos lo que más importa, tu familia y tu patrimonio. Tu tranquilidad es nuestro compromiso.",
      ],
      en: [
        "Migratax Solutions was born from one conviction: no one should face the uncertainty of migrating, filing taxes or validating documents in a new country alone. Ana Calderón brought together the immigration, tax and legal expertise that families truly need, all under one roof.",
        "As IRS Certified Acceptance Agents (CAA), we work with precision and warmth: we explain every step, take care of every detail and protect what matters most, your family and your assets. Your peace of mind is our commitment.",
      ],
    },
    image: "/about-ana.png",
    highlights: [
      { value: "CAA", label: { es: "Certificados por el IRS", en: "IRS certified agents" } },
      { value: "3 en 1", label: { es: "Inmigración, taxes y legal", en: "Immigration, tax & legal" } },
      { value: "100%", label: { es: "Validez oficial", en: "Official standing" } },
    ],
  },
  contact: {
    title: {
      es: "Da el primer paso hoy",
      en: "Take the first step today",
    },
    subtitle: {
      es: "Agendá tu consulta y empecemos a construir tu futuro sobre una base sólida y sin errores.",
      en: "Book your consultation and let's start building your future on a solid, mistake-free foundation.",
    },
    whatsappMessage: {
      es: "¡Hola Migratax! Quiero agendar una consulta.",
      en: "Hi Migratax! I'd like to book a consultation.",
    },
  },
  seo: {
    title: {
      es: "Migratax Solutions — Inmigración, Taxes y Servicios Legales en Florida",
      en: "Migratax Solutions — Immigration, Taxes & Legal Services in Florida",
    },
    description: {
      es: "Asesoría integral para inmigrar a Estados Unidos: ajuste de estatus, asilo, ciudadanía, impuestos, ITIN, LLC y notaría en Florida. Agentes certificados por el IRS (CAA).",
      en: "All-in-one advice to immigrate to the U.S.: adjustment of status, asylum, citizenship, taxes, ITIN, LLC and notary in Florida. IRS Certified Acceptance Agents (CAA).",
    },
    keywords: [
      "inmigración florida",
      "ajuste de estatus",
      "ciudadanía americana",
      "ITIN",
      "LLC",
      "taxes",
      "notaría florida",
      "asilo",
    ],
  },
};
