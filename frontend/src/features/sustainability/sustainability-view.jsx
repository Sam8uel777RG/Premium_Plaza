"use client";

import ArticleCollection from "@/components/editorial/article-collection";
import SustainabilityCard from "./components/sustainability-card";
import SustainabilityHero from "./components/sustainability-hero";

/** Compone la portada y la tarjeta de la sección con los controles de listado compartidos. */
export default function SustainabilityView({ data, locale, dictionary }) {
  const t = { ...dictionary.newsPage, ...dictionary.sustainabilityPage };

  return (
    <>
      <SustainabilityHero image={data.image} t={t} />
      <ArticleCollection articles={data.articles} locale={locale} t={t} sectionId="explorar-sostenibilidad" Card={SustainabilityCard} />
    </>
  );
}
