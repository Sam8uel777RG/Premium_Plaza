// Directorio interactivo de ubicaciones para el encabezado y Servicios.
export const MALL_MAP_URL = "https://ccpremiumplaza.qr.mapvx.com/en";

// Idiomas admitidos por las rutas y valor de respaldo al construir enlaces.
export const LOCALES = ["es", "en"];
export const DEFAULT_LOCALE = "es";

// Relaciona las claves del diccionario con las secciones de la navegación.
export const NAV_ITEMS = [
  { key: "inicio", href: "" },
  { key: "marcas", href: "marcas" },
  { key: "servicios", href: "servicios" },
  { key: "eventos", href: "eventos" },
  { key: "sostenibilidad", href: "sostenibilidad" },
  { key: "noticias", href: "noticias" },
  { key: "planMaestro", href: "plan-maestro" },
  { key: "mapa", href: "mapa" },
];

// El valor null conserva el icono mientras se confirma el enlace oficial.
export const SOCIALS = [
  { name: "WhatsApp", href: "https://wa.me/573193221975", icon: "whatsapp" },
  { name: "Facebook", href: "https://www.facebook.com/ccpremiumplaza/", icon: "facebook" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCfR299_AsN3xjSVX5CoKKvw", icon: "youtube" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/ccpremiumplaza/", icon: "linkedin" },
  { name: "TikTok", href: null, icon: "tiktok" },
  { name: "Instagram", href: "https://www.instagram.com/ccpremiumplaza/", icon: "instagram" },
];

// Color de la píldora de categoría en las tarjetas de marca
export const CATEGORY_STYLES = {
  Moda: "bg-[#E6D4F5] text-[#7B2FBE]",
  Restaurante: "bg-[#FDE3C4] text-[#C25E00]",
  Infantiles: "bg-[#DCEAF2] text-brand-blue",
  Calzados: "bg-[#DCEAF2] text-brand-blue",
};
// Las tarjetas aplican esta clase cuando la categoría recibida no tiene un color asignado.
export const DEFAULT_CATEGORY_STYLE = "bg-[#E8E8E8] text-[#444]";