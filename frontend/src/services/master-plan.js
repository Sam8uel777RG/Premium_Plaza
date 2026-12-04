import { masterPlanMock } from "@/mocks/master-plan";
import { availableImage } from "./public-images";
import { request } from "./api";

/** Ordena el catálogo publicado y resuelve las fotos oficiales antes de usar los recortes del pendón. */
export async function getMasterPlanData(locale) {
  const data = await request("/master-plan", masterPlanMock);
  const poster = availableImage(data.poster);

  function resolvePhoto({ image, fallback, crop }) {
    return { image: availableImage(image) ?? availableImage(fallback), poster: crop ? poster : null, crop };
  }

  const projects = data.projects
    .filter(({ visible }) => visible)
    .sort((a, b) => a.order - b.order)
    .map(({ id, icon, status, stage, en, es, image, crop }) => ({
      id, icon, status, stage, ...(locale === "en" ? en ?? es : es), ...resolvePhoto({ image, crop }),
    }));

  return {
    hero: resolvePhoto(data.hero),
    closing: resolvePhoto(data.closing),
    stages: ["available", "upcoming"].map((id) => ({
      id, projects: projects.filter(({ stage }) => stage === id),
    })).filter(({ projects }) => projects.length),
  };
}
