import { newsMock } from "@/mocks/news";
import { sustainabilityArticles, sustainabilityHero } from "@/mocks/sustainability";
import { availableImage } from "./public-images";
import { request } from "./api";

// El catálogo local combina las dos secciones. La API entrega el catálogo completo.
const articlesFallback = {
  ...newsMock,
  sustainabilityHero,
  articles: [...newsMock.articles, ...sustainabilityArticles],
};

/**
 * Filtra por categoría antes de localizar los textos y resolver las imágenes.
 * El listado general excluye las publicaciones de Sostenibilidad.
 */
export async function getNewsData(locale, category) {
  const data = await request("/news", articlesFallback);
  const isSustainability = category === "sostenibilidad";
  const defaultHero = isSustainability ? sustainabilityHero : newsMock.hero;
  const hero = (isSustainability ? data.sustainabilityHero : data.hero) ?? defaultHero;
  const selectedArticles = data.articles.filter((article) => (
    isSustainability === (article.category === "sostenibilidad")
  ));

  return {
    image: availableImage(hero.image) ?? availableImage(hero.fallback ?? defaultHero.fallback),
    articles: selectedArticles.map(({ id, date, image, fallback, preview, ...content }) => {
      const officialImage = availableImage(image) ?? availableImage(fallback);
      const temporaryImage = officialImage ? null : availableImage(preview);
      return {
        id, date, ...(content[locale] ?? content.es),
        image: officialImage ?? temporaryImage,
        imagePreview: Boolean(temporaryImage),
      };
    }),
  };
}
