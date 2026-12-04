import { Search, Tag, Drama, Shapes, Music } from "lucide-react";

const ICONS = { entretenimiento: Drama, promociones: Tag, infantil: Shapes, musica: Music };

/** La búsqueda y las cápsulas aplican el mismo filtro en agenda y calendario. */
export default function EventsFilters({ categories, category, onCategory, query, onQuery, t }) {
  return (
    <div id="explorar-eventos" className="mx-auto max-w-[1440px] scroll-mt-28 px-4 md:px-10">
      <div className="mt-6 h-0.5 rounded-full bg-accent" aria-hidden />
      <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="flex items-center gap-2 text-[clamp(1.35rem,3vw,2rem)] font-bold">
          <span className="h-9 w-2 shrink-0 rounded-md bg-accent" aria-hidden />
          {t.title}
        </h2>
        <form role="search" onSubmit={(e) => e.preventDefault()}
          className="flex min-h-10 w-full items-center rounded-full border border-brand-blue px-4 md:w-[320px]">
          <Search size={18} aria-hidden />
          <input type="text" role="searchbox" inputMode="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder={t.search} aria-label={t.search}
            className="ml-2 min-h-9 min-w-0 flex-1 border-l border-slate-300 pl-3 text-sm outline-none placeholder:text-[#666]" />
        </form>
      </div>

      <div className="track-scroll -mx-4 mt-5 pl-4 md:mx-0 md:pl-0">
        <ul className="flex w-max items-center gap-3 pb-3 pr-4" role="group" aria-label="Categorías">
          <li>
            <button onClick={() => onCategory("all")} aria-pressed={category === "all"}
              className={`min-h-10 rounded-full border border-brand-blue px-5 text-sm font-semibold md:text-base ${category === "all" ? "bg-brand-blue text-white" : "bg-white text-black"}`}>
              {t.all}
            </button>
          </li>
          {categories.map((c) => {
            const Icon = ICONS[c.id] ?? Tag;
            const active = category === c.id;
            return (
              <li key={c.id}>
                <button onClick={() => onCategory(c.id)} aria-pressed={active}
                  className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-brand-blue px-4 text-sm font-semibold md:px-6 md:text-base ${active ? "bg-brand-blue text-white" : "bg-white text-black hover:bg-surface"}`}>
                  <Icon size={18} aria-hidden /> {t.categories[c.id] ?? c.id}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}