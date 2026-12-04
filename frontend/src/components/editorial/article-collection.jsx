"use client";

import { useState } from "react";
import { monthKey } from "@/utils/dates";
import ArticleFilters from "./article-filters";
import ArticleGrid from "./article-grid";
import ArticleModal from "./article-modal";

const PAGE_SIZE = 4;

/** Coordina la selección de filtros, la página actual y el detalle abierto. */
export default function ArticleCollection({ articles, locale, t, sectionId, Card }) {
  const [month, setMonth] = useState("");
  const [order, setOrder] = useState("default");
  const [page, setPage] = useState(1);
  const [active, setActive] = useState(null);
  const months = [...new Set(articles.map(({ date }) => monthKey(date)))].sort().reverse();
  const latest = articles.reduce((recent, article) => article.date > (recent?.date ?? "") ? article : recent, null);
  const filtered = articles.filter((article) => !month || monthKey(article.date) === month)
    .sort((a, b) => order === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const offset = (page - 1) * PAGE_SIZE;
  const cards = filtered.slice(offset, offset + PAGE_SIZE);

  function changeMonth(value) {
    setMonth(value);
    setPage(1);
  }

  function changeOrder(value) {
    setOrder(value);
    setPage(1);
  }

  return (
    <>
      <section id={sectionId} aria-label={t.listLabel} className="mx-auto max-w-[1440px] scroll-mt-28 px-4 pb-12 pt-5 md:px-10 md:pt-7">
        <ArticleFilters month={month} months={months} order={order} onMonth={changeMonth} onOrder={changeOrder} locale={locale} t={t} />
        <ArticleGrid Card={Card} cards={cards} latestId={latest?.id} locale={locale} t={t}
          total={filtered.length} page={page} pageCount={pageCount} onPage={setPage} onRead={setActive} />
      </section>
      <ArticleModal article={active} t={t} onClose={() => setActive(null)} />
    </>
  );
}
