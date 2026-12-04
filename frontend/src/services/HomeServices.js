import { existsSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { homeMock } from "@/mocks/home";
import { request } from "./api";

/** Comprueba los archivos de public y devuelve null cuando falta la imagen local. */
/**
 * @param {string|undefined|null} source Ruta local desde / o URL externa.
 * @returns {string|null} La fuente recibida si puede usarse, o null si está vacía o el archivo local no existe.
 * La comprobación del sistema de archivos solo se aplica a las rutas locales de public.
 */
export function availableImage(source) {
  if (!source) return null;
  if (!source.startsWith("/") || source.startsWith("//")) return source;
  return existsSync(join(process.cwd(), "public", source)) ? source : null;
}

/** Comparte la carga entre el layout y la página durante el render y prepara los recursos disponibles. */
/**
 * @returns {Promise<object>} Datos del Home con imágenes normalizadas para los componentes.
 * El servicio usa /home si hay una URL de API. Si falta la configuración, toma el contrato equivalente de mocks/home.js.
 */
export const getHomeData = cache(async () => {
  const data = await request("/home", homeMock);
  const withImage = (item) => ({ ...item, image: availableImage(item.image) });

  return {
    ...data,
    // El encabezado y el pie comparten el logo blanco sobre fondo oscuro.
    logo: availableImage("/images/logos/Logo_Blanco.png") ?? availableImage("/images/logos/logo-premium-plaza.png"),
    // Los banners y el popup requieren imagen. Las tarjetas conservan su contenido si falta la foto.
    banners: data.banners.map(withImage).filter((banner) => banner.image),
    featuredBrands: data.featuredBrands.map(withImage),
    services: data.services.map(withImage),
    featuredEvents: data.featuredEvents.map(withImage),
    popup: data.popup && availableImage(data.popup.image) ? data.popup : null,
  };
});
