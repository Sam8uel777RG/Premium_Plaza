const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/** Usa la API si NEXT_PUBLIC_API_URL está definida; si no, devuelve el mock. */
/**
 * @param {string} path Ruta del recurso, con barra inicial.
 * @param {*} fallback Valor que se devuelve cuando no se configuró la URL de la API.
 * @returns {Promise<*>} Datos locales o contenido JSON de una respuesta correcta.
 * @throws {Error} Si la petición falla, el servidor devuelve un estado de error o el cuerpo no se puede interpretar.
 */
export async function request(path, fallback) {
  if (!BASE_URL) return fallback;
  // Next.js puede conservar la respuesta de la API durante 60 segundos antes de revalidarla.
  const res = await fetch(`${BASE_URL}${path}`, { next: { revalidate: 60 } });
  // Un fallo de la API se propaga para distinguirlo del modo con datos locales.
  if (!res.ok) throw new Error(`API ${res.status} en ${path}`);
  return res.json();
}