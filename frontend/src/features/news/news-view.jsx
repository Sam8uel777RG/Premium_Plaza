"use client";

import ArticleCollection from "@/components/editorial/article-collection";
import NewsCard from "./components/news-card";
import NewsHero from "./components/news-hero";

/** Compone la portada y la tarjeta de la sección con los controles de listado compartidos. */
export default function NewsView({ data, locale, t }) {
  return (
    <>
      <NewsHero image={data.image} t={t} />
      <ArticleCollection articles={data.articles} locale={locale} t={t} sectionId="explorar-noticias" Card={NewsCard} />
    </>
  );
}
