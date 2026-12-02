export type LocationSlug = "phoenix-metro" | "mohave-county" | "yavapai-county" | "snowflake-pinetop";

export interface LocationPageContent {
  slug: LocationSlug;
  city: string;
  subtitle: string;
  title: string;
  description: string;
  intro: string;
  highlights: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

export const locationPagesEn: LocationPageContent[] = [
  {
    slug: "phoenix-metro",
    city: "Phoenix Metro",
    subtitle: "Phoenix Metro Services",
    title: "Supervised Visitation in the Phoenix Metro Area",
    description:
      "Arizona Family Connections supports families across the Phoenix Metro area with safe, structured visitation and exchange services.",
    intro:
      "Our Phoenix location support focuses on child-centered, neutral supervision for families navigating court-ordered parenting time.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Supervised Visits",
        description:
          "Structured visitation support designed to protect child safety and meaningful parent-child connection.",
      },
      {
        icon: "/images/sheild-icon-blue.svg",
        title: "Safe Exchanges",
        description:
          "Neutral exchanges to reduce conflict and support smoother transitions between caregivers.",
      },
      {
        icon: "/images/pen-icon.svg",
        title: "Objective Reports",
        description:
          "Clear, factual records to support documentation needs for legal and case planning purposes.",
      },
    ],
  },
  {
    slug: "mohave-county",
    city: "Mohave County",
    subtitle: "Mohave County Services",
    title: "Supervised Visitation in Mohave County",
    description:
      "Arizona Family Connections provides compassionate visitation support for families throughout Mohave County.",
    intro:
      "Families in Mohave County can access supervised visitation, exchange support, and professional documentation tailored to case needs.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Supervised Visits",
        description:
          "Safe, structured visits led by trained supervisors focused on child well-being.",
      },
      {
        icon: "/images/webcam-icon.svg",
        title: "Telephone / Video",
        description:
          "Remote options are available when in-person scheduling or distance presents barriers.",
      },
      {
        icon: "/images/az81-icon.svg",
        title: "Rule 81 Support",
        description:
          "Services aligned with Arizona Rule 81 expectations for supervised visitation cases.",
      },
    ],
  },
  {
    slug: "yavapai-county",
    city: "Yavapai County",
    subtitle: "Yavapai County Services",
    title: "Supervised Visitation in Yavapai County",
    description:
      "Arizona Family Connections helps families throughout Yavapai County with consistent, neutral supervised visitation services.",
    intro:
      "Our Yavapai County support emphasizes safety, clarity, and consistency so families can move forward with confidence.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Supervised Visits",
        description:
          "Monitored parenting time in a structured setting that prioritizes safety and emotional stability.",
      },
      {
        icon: "/images/sheild-icon-blue.svg",
        title: "Safe Exchanges",
        description:
          "Conflict-aware exchange processes that promote calm transitions for children.",
      },
      {
        icon: "/images/pen-icon.svg",
        title: "Reports",
        description:
          "Professional, neutral reporting to support legal teams and family court processes.",
      },
    ],
  },
  {
    slug: "snowflake-pinetop",
    city: "Snowflake / Pinetop",
    subtitle: "Navajo County Services",
    title: "Supervised Visitation in Snowflake / Pinetop",
    description:
      "Arizona Family Connections supports families in Snowflake and Pinetop with safe, structured supervised visitation and exchange services.",
    intro:
      "Our Navajo County team provides child-centered supervision and dependable service options tailored to each family plan.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Supervised Visits",
        description:
          "Structured visits focused on child safety, stability, and positive parent-child connection.",
      },
      {
        icon: "/images/sheild-icon-blue.svg",
        title: "Safe Exchanges",
        description:
          "Neutral exchange support to reduce conflict and protect children during transitions.",
      },
      {
        icon: "/images/pen-icon.svg",
        title: "Objective Reports",
        description:
          "Clear, professional documentation to support legal and case planning needs.",
      },
    ],
  },
];

export const locationPagesEs: LocationPageContent[] = [
  {
    slug: "phoenix-metro",
    city: "Phoenix Metro",
    subtitle: "Servicios en Phoenix Metro",
    title: "Visitas supervisadas en Phoenix Metro",
    description:
      "Arizona Family Connections apoya a familias en el area metropolitana de Phoenix con servicios de visita y entrega seguros y estructurados.",
    intro:
      "Nuestro apoyo en Phoenix se centra en la seguridad infantil, la neutralidad y la conexión significativa entre padres e hijos.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Visitas supervisadas",
        description:
          "Acompañamiento estructurado para proteger la seguridad del menor y apoyar una conexión positiva.",
      },
      {
        icon: "/images/sheild-icon-blue.svg",
        title: "Intercambio seguro",
        description:
          "Entregas en entorno neutral para reducir conflicto y mejorar transiciones.",
      },
      {
        icon: "/images/pen-icon.svg",
        title: "Informes objetivos",
        description:
          "Registros claros y objetivos para necesidades legales y seguimiento del caso.",
      },
    ],
  },
  {
    slug: "mohave-county",
    city: "Condado de Mohave",
    subtitle: "Servicios en el condado de Mohave",
    title: "Visitas supervisadas en el condado de Mohave",
    description:
      "Arizona Family Connections ofrece apoyo compasivo de visitas supervisadas para familias en todo el condado de Mohave.",
    intro:
      "Las familias del condado de Mohave pueden acceder a visitas supervisadas, intercambios seguros y documentación profesional.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Visitas supervisadas",
        description:
          "Visitas seguras y estructuradas guiadas por supervisores capacitados.",
      },
      {
        icon: "/images/webcam-icon.svg",
        title: "Telefono / Video",
        description:
          "Opciones remotas cuando la distancia o el horario dificultan visitas presenciales.",
      },
      {
        icon: "/images/az81-icon.svg",
        title: "Regla 81",
        description:
          "Servicios alineados con la Regla 81 de Arizona para casos de visitas supervisadas.",
      },
    ],
  },
  {
    slug: "yavapai-county",
    city: "Condado de Yavapai",
    subtitle: "Servicios en el condado de Yavapai",
    title: "Visitas supervisadas en el condado de Yavapai",
    description:
      "Arizona Family Connections ayuda a familias de todo el condado de Yavapai con servicios de visitas supervisadas neutrales y consistentes.",
    intro:
      "Nuestro apoyo en el condado de Yavapai prioriza seguridad, claridad y constancia para avanzar con mayor confianza.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Visitas supervisadas",
        description:
          "Tiempo de convivencia monitoreado en un entorno estructurado y seguro.",
      },
      {
        icon: "/images/sheild-icon-blue.svg",
        title: "Intercambio seguro",
        description:
          "Procesos de entrega pensados para reducir conflicto en transiciones.",
      },
      {
        icon: "/images/pen-icon.svg",
        title: "Informes",
        description:
          "Documentacion profesional y neutral para procesos legales y familiares.",
      },
    ],
  },
  {
    slug: "snowflake-pinetop",
    city: "Snowflake / Pinetop",
    subtitle: "Servicios del condado de Navajo",
    title: "Visitas supervisadas en Snowflake / Pinetop",
    description:
      "Arizona Family Connections apoya a familias en Snowflake y Pinetop con servicios de visita e intercambio seguros y estructurados.",
    intro:
      "Nuestro equipo del condado de Navajo brinda supervision centrada en el bienestar infantil y opciones de servicio adaptadas a cada plan familiar.",
    highlights: [
      {
        icon: "/images/home-icon.svg",
        title: "Visitas supervisadas",
        description:
          "Visitas estructuradas enfocadas en la seguridad del menor, la estabilidad y una conexion positiva.",
      },
      {
        icon: "/images/sheild-icon-blue.svg",
        title: "Intercambio seguro",
        description:
          "Apoyo en entregas neutrales para reducir conflicto y proteger al menor durante las transiciones.",
      },
      {
        icon: "/images/pen-icon.svg",
        title: "Informes objetivos",
        description:
          "Documentacion clara y profesional para necesidades legales y de seguimiento del caso.",
      },
    ],
  },
];
