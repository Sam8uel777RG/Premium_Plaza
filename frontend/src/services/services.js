import { servicesMock } from "@/mocks/services";
import { availableImage } from "./public-images";

/** Prepara los textos y fotos del catálogo sin cambiar los datos del carrusel del Home. */
export function getServicesData(locale) {
  const { hero, featured, additional } = servicesMock;

  function localize(service) {
    const { id, image, es, en } = service;
    const original = availableImage(image ?? `/images/services/${id}.jpg`);
    const preview = original ? null : availableImage(`/images/services/${id}-concept.webp`);
    return { id, ...(locale === "en" ? en : es), image: original ?? preview, imagePreview: Boolean(preview) };
  }

  return {
    image: availableImage(hero.image) ?? availableImage(hero.fallback),
    featured: featured.map(localize),
    additional: additional.map(localize),
  };
}
