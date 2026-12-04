import { cache } from "react";
import { homeMock } from "@/mocks/home";
import { request } from "./api";
import { availableImage } from "./public-images";

/** Comparte la carga entre el layout y la página durante el render y prepara los recursos disponibles. */
/**
 * @returns {Promise<object>} Datos del Home con imágenes normalizadas para los componentes.
 * El servicio usa /home si hay una URL de API. Si falta la configuración, toma el contrato equivalente de mocks/home.js.
 */
export const getHomeData = cache(async () => {
  const data = await request("/home", homeMock);
  const withImage = (item) => ({ ...item, image: availableImage(item.image) });

  const popup = data.popup ? withImage(data.popup) : null;

  return {
    ...data,
    // El encabezado y el pie comparten el logo blanco sobre fondo oscuro.
    logo: availableImage("/images/logos/Logo_Blanco.png") ?? availableImage("/images/logos/logo-premium-plaza.png"),
    // Los banners y el popup requieren imagen. Las tarjetas conservan su contenido si falta la foto.
    banners: data.banners.map(withImage).filter((banner) => banner.image),
    featuredBrands: data.featuredBrands.map(withImage),
    services: data.services.map(withImage),
    featuredEvents: data.featuredEvents.map(withImage),
    popup: popup?.image ? popup : null,
  };
});
