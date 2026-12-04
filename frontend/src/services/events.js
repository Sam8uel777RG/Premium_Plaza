import { eventsMock } from "@/mocks/EventsMocks";
import { availableImage } from "./public-images";
import { request } from "./api";

const SHARED_HERO = "/images/bannerhero/bannerhero.png";

/** Resuelve las imágenes antes de enviar la agenda y el calendario al navegador. */
export async function getEventsData() {
  const data = await request("/events", eventsMock);

  return {
    ...data,
    hero: { ...data.hero, image: availableImage(data.hero.image) ?? availableImage(SHARED_HERO) },
    events: data.events.map((event) => {
      const original = availableImage(event.image);
      // El arte temporal se usa únicamente mientras falta el archivo oficial del evento.
      const preview = original ? null : availableImage(`/images/events/${event.slug}-concept.webp`);

      return { ...event, image: original ?? preview, imagePreview: Boolean(preview) };
    }),
  };
}
