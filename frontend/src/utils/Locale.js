import { LOCALES, DEFAULT_LOCALE } from "@/constants/Site";
/** Comprueba que el prefijo pertenece a los idiomas admitidos por el sitio. */
export const isValidLocale = (l) => LOCALES.includes(l);
/** Construye la ruta con su prefijo de idioma. path es relativo a la portada de ese idioma. */
/**
 * @param {string} [locale=DEFAULT_LOCALE] Prefijo de idioma.
 * @param {string} [path=''] Sección y consulta opcionales, sin barra inicial.
 * @returns {string} Ruta absoluta dentro del sitio, como /es o /es/marcas?q=cafe.
 */
export const localePath = (locale = DEFAULT_LOCALE, path = "") => `/${locale}${path ? `/${path}` : ""}`;