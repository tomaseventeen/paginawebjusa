import {
  Map,
  Satellite,
  Camera,
  Scan,
  FileText,
  Layers,
  Mountain,
  Image,
  Box,
  Ruler,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "JUSA TOPOGRAFÍA",
  slogan: "Precisión, Tecnología y Confianza para tus Proyectos",
  email: "contacto@jusatopografia.com",
  phone: "+52 55 1234 5678",
  whatsapp: "5215512345678",
  address: "Ciudad de México, México",
  social: {
    linkedin: "https://linkedin.com/company/jusa-topografia",
    facebook: "https://facebook.com/jusatopografia",
    instagram: "https://instagram.com/jusatopografia",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/cotizador", label: "Cotizador" },
  { href: "/contacto", label: "Contacto" },
];

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { href: "/entregables", label: "Entregables" },
  { href: "/proceso", label: "Proceso" },
];

export const STATS = [
  { value: 350, suffix: "+", label: "Proyectos realizados" },
  { value: 12500, suffix: "+", label: "Hectáreas levantadas" },
  { value: 2800, suffix: "+", label: "Horas de vuelo" },
  { value: 850, suffix: "M", label: "Puntos procesados" },
];

export const SERVICES = [
  {
    id: "estacion-total",
    icon: Ruler,
    title: "Levantamientos con Estación Total",
    shortDescription:
      "Precisión milimétrica para obra, urbanización y control topográfico.",
    description:
      "Mediciones de alta precisión mediante estación total robótica para proyectos que requieren exactitud milimétrica en obra y diseño.",
    what: "La estación total es un instrumento topográfico que integra teodolito y distanciómetro electrónico para medir ángulos y distancias con precisión centimétrica o milimétrica.",
    purpose:
      "Sirve para determinar coordenadas precisas de puntos en el terreno, levantar planimetría y altimetría, y controlar geometrías en obra.",
    applications: ["Urbanización", "Carreteras", "Construcción", "Control de obra"],
    advantages: [
      "Precisión milimétrica",
      "Ideal para espacios reducidos",
      "Control de obra en tiempo real",
      "Compatible con CAD y BIM",
    ],
  },
  {
    id: "gnss",
    icon: Satellite,
    title: "Levantamientos GNSS",
    shortDescription:
      "RTK y PPK para georreferenciación y grandes extensiones.",
    description:
      "Posicionamiento satelital con tecnología GNSS RTK y PPK para georreferenciación y levantamientos de gran extensión.",
    what: "GNSS (Sistema Global de Navegación por Satélite) utiliza constelaciones GPS, GLONASS, Galileo y BeiDou para determinar posiciones en el terreno.",
    purpose:
      "Permite georreferenciar levantamientos, establecer redes de control y realizar mediciones rápidas en amplias superficies con RTK (tiempo real) o PPK (post-procesado).",
    applications: ["Catastro", "Cartografía", "Obras civiles", "Redes geodésicas"],
    advantages: [
      "RTK y PPK disponibles",
      "Alta productividad en campo",
      "Georreferenciación oficial",
      "Ideal para grandes extensiones",
    ],
    extra: ["RTK: corrección en tiempo real", "PPK: máxima precisión post-proceso", "Georreferenciación WGS84/ITRF"],
  },
  {
    id: "fotogrametria",
    icon: Camera,
    title: "Fotogrametría con Dron",
    shortDescription:
      "Ortomosaicos, MDT, MDS y modelos 3D con resolución centimétrica.",
    description:
      "Captura aérea con drones RTK para ortomosaicos, modelos digitales de terreno y superficie con resolución centimétrica.",
    what: "La fotogrametría con dron captura imágenes aéreas geo-referenciadas que se procesan para generar ortomosaicos, MDT, MDS y curvas de nivel.",
    purpose:
      "Documentar grandes extensiones de forma rápida y económica, generando productos cartográficos y modelos 3D del terreno.",
    applications: ["Minería", "Agricultura", "Construcción", "Estudios ambientales"],
    advantages: [
      "Ortomosaicos de alta resolución",
      "MDT y MDS precisos",
      "Curvas de nivel automáticas",
      "Seguimiento temporal de obra",
    ],
    deliverables: ["Ortomosaico geo-referenciado", "MDT/MDS", "Curvas de nivel", "Modelo 3D texturizado"],
  },
  {
    id: "lidar",
    icon: Scan,
    title: "Escaneo LiDAR con Dron",
    shortDescription:
      "Nubes de puntos densas con penetración de vegetación.",
    description:
      "Captura láser aérea con penetración de vegetación para nubes de puntos densas y modelos de terreno bajo doseles forestales.",
    what: "LiDAR (Light Detection and Ranging) emite pulsos láser que miden distancias a la superficie, generando millones de puntos 3D por segundo.",
    purpose:
      "Obtener modelos de terreno precisos bajo vegetación densa, líneas eléctricas, corredores viales y estudios hidrológicos.",
    applications: [
      "Carreteras",
      "Líneas eléctricas",
      "Minería",
      "Estudios hidrológicos",
      "Planeación urbana",
    ],
    advantages: [
      "Alta precisión vertical",
      "Penetración de vegetación",
      "Grandes extensiones en poco tiempo",
      "Ideal para corredores lineales",
    ],
    benefits: [
      "Precisión centimétrica",
      "Rapidez de captura",
      "Cobertura de grandes áreas",
      "Operación en vegetación densa",
    ],
  },
];

export const DELIVERABLES: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  { icon: FileText, title: "Planos topográficos", description: "Planimetría y altimetría en formatos DWG y PDF." },
  { icon: Mountain, title: "Curvas de nivel", description: "Curvas configuradas según normativa del proyecto." },
  { icon: Layers, title: "MDT", description: "Modelo Digital de Terreno sin elementos artificiales." },
  { icon: Layers, title: "MDS", description: "Modelo Digital de Superficie incluyendo vegetación y estructuras." },
  { icon: Image, title: "Ortofotos", description: "Mosaicos geo-referenciados de alta resolución." },
  { icon: Box, title: "Nubes de puntos", description: "LAS/LAZ con clasificación y atributos." },
  { icon: Box, title: "Modelos 3D", description: "Mallas y modelos para visualización y análisis." },
  { icon: Ruler, title: "Archivos CAD", description: "Entregables compatibles con AutoCAD y Civil 3D." },
  { icon: Map, title: "Archivos GIS", description: "Shapefile, GeoPackage y servicios WMS/WFS." },
  { icon: ClipboardList, title: "Informes técnicos", description: "Memorias de cálculo y metodología." },
];

export type ProjectCategory = "gnss" | "topografia" | "fotogrametria" | "lidar";

export const PROJECTS: {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  image: string;
  height: "tall" | "medium" | "short";
}[] = [
  { id: "1", title: "Urbanización residencial", category: "topografia", location: "Edo. Méx.", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80", height: "tall" },
  { id: "2", title: "Red geodésica GNSS", category: "gnss", location: "Jalisco", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80", height: "medium" },
  { id: "3", title: "Ortomosaico minero", category: "fotogrametria", location: "Sonora", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80", height: "short" },
  { id: "4", title: "Corredor vial LiDAR", category: "lidar", location: "Querétaro", image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80", height: "tall" },
  { id: "5", title: "Control de obra", category: "topografia", location: "CDMX", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80", height: "medium" },
  { id: "6", title: "Catastro municipal", category: "gnss", location: "Puebla", image: "https://images.unsplash.com/photo-1524661136852-99d05a462f3d?w=800&q=80", height: "short" },
  { id: "7", title: "Monitoreo agrícola", category: "fotogrametria", location: "Sinaloa", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80", height: "tall" },
  { id: "8", title: "Línea de transmisión", category: "lidar", location: "Veracruz", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80", height: "medium" },
  { id: "9", title: "Estudio hidrológico", category: "lidar", location: "Chiapas", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80", height: "short" },
];

export const PROCESS_STEPS = [
  { step: 1, title: "Contacto", description: "Recibimos tu solicitud y agendamos una reunión inicial." },
  { step: 2, title: "Análisis del proyecto", description: "Evaluamos alcance, ubicación, normativa y requerimientos técnicos." },
  { step: 3, title: "Cotización", description: "Entregamos propuesta detallada con tiempos, entregables y costos." },
  { step: 4, title: "Trabajo de campo", description: "Ejecutamos levantamiento con equipos calibrados y personal certificado." },
  { step: 5, title: "Procesamiento", description: "Generamos modelos, planos y productos según especificaciones." },
  { step: 6, title: "Entrega final", description: "Entregamos archivos, informes y soporte técnico post-entrega." },
];

export const FAQ_ITEMS = [
  {
    question: "¿Qué diferencia existe entre GNSS y estación total?",
    answer:
      "La estación total es ideal para espacios reducidos y control de obra con precisión milimétrica mediante líneas de visión. GNSS permite levantar grandes extensiones de forma más rápida usando satélites, siendo excelente para georreferenciación y proyectos de gran escala. En muchos proyectos combinamos ambas tecnologías.",
  },
  {
    question: "¿Cuándo conviene usar LiDAR?",
    answer:
      "LiDAR es la mejor opción cuando hay vegetación densa, se requieren modelos de terreno bajo el dosel, o se trabajan corredores lineales extensos como carreteras y líneas eléctricas. También es ideal cuando se necesita alta densidad de puntos en corto tiempo.",
  },
  {
    question: "¿Qué precisión tienen los levantamientos?",
    answer:
      "La precisión depende del método: estación total alcanza ±5–10 mm, GNSS RTK ±1–2 cm, fotogrametría con dron RTK ±2–5 cm en planimetría, y LiDAR ±5–15 cm en vertical según configuración. Definimos la metodología según los requerimientos de tu proyecto.",
  },
  {
    question: "¿Qué entregables reciben los clientes?",
    answer:
      "Entregamos planos topográficos, curvas de nivel, MDT/MDS, ortofotos, nubes de puntos, modelos 3D, archivos CAD/GIS e informes técnicos. Todos los productos van geo-referenciados al sistema de coordenadas acordado.",
  },
  {
    question: "¿Cómo solicito una cotización?",
    answer:
      "Puedes usar nuestro cotizador en la sección dedicada, completar el formulario de contacto, escribirnos por WhatsApp o llamarnos directamente. Respondemos en un máximo de 24 horas hábiles.",
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "gnss", label: "GNSS" },
  { id: "topografia", label: "Topografía" },
  { id: "fotogrametria", label: "Fotogrametría" },
  { id: "lidar", label: "LiDAR" },
];

export const HOME_CTA_CARDS = [
  {
    title: "Cotiza tu proyecto",
    description: "Estimación inteligente en minutos según superficie y complejidad.",
    href: "/cotizador",
    label: "Ir al cotizador",
  },
  {
    title: "Conoce nuestro trabajo",
    description: "Portafolio de proyectos en topografía, GNSS, fotogrametría y LiDAR.",
    href: "/proyectos",
    label: "Ver proyectos",
  },
  {
    title: "Hablemos",
    description: "Formulario, WhatsApp o llamada directa con nuestro equipo.",
    href: "/contacto",
    label: "Contactar",
  },
];
