import Pagination from "@/components/ui/pagination";

/** Presenta la página actual con su conteo y los controles de paginación. */
export default function ArticleGrid({ cards, latestId, locale, t, total, page, pageCount, onPage, onRead, Card }) {
  return (
    <>
      {cards.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 md:gap-6">
          {cards.map((article) => (
            <li key={article.id} className="relative hover:z-10 focus-within:z-10">
              <Card article={article} recent={latestId === article.id} locale={locale} t={t} onRead={onRead} />
            </li>
          ))}
        </ul>
      ) : <p className="py-10 text-center">{t.empty}</p>}
      <div className="mt-7 flex flex-col items-center gap-2">
        <p role="status" className="text-center text-sm text-muted">{t.showing.replace("{shown}", cards.length).replace("{total}", total)}</p>
        <Pagination page={page} totalPages={pageCount} onChange={onPage} t={t} large />
      </div>
    </>
  );
}
