"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { localePath } from "@/utils/Locale";
import Pagination from "@/components/ui/pagination";
import BrandsHero from "./components/BrandsHero";
import BrandsSidebar from "./components/brands-sidebar";
import BrandFilters from "./components/brand-filters";
import BrandCard from "@/features/home/components/BrandCard";
import BrandModal from "./components/brand-modal";

// La cuadrícula de resultados muestra hasta doce marcas por página.
const PAGE_SIZE = 12;
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Coordina los filtros, la paginación y el detalle; el Home comparte la tarjeta. */
export default function BrandsView({ data, t, tBrands, locale, initialQuery = "", initialBrandId = null, fromHome = false }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [selected, setSelected] = useState([]);
  const [tower, setTower] = useState("");
  const [floor, setFloor] = useState("");
  const [sort, setSort] = useState("asc");
  const [page, setPage] = useState(1);
  const [active, setActive] = useState(() => data.brands.find((b) => (b.slug === initialBrandId || String(b.id) === String(initialBrandId))) ?? null);

  const reset = (fn) => (v) => { fn(v); setPage(1); };
  const toggleCategory = (c) => { setSelected((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c])); setPage(1); };

  const towers = useMemo(() => [...new Set(data.brands.map((b) => b.tower))].sort(), [data.brands]);
  const floors = useMemo(() => [...new Set(data.brands.map((b) => b.floor))].sort((a, b) => a - b), [data.brands]);

  // Base: búsqueda + torre + piso. Los contadores de categorías salen de aquí.
  const base = useMemo(() => {
    const q = norm(query.trim());
    return data.brands.filter((b) =>
      (!q || norm(b.name + " " + b.category).includes(q)) && (!tower || b.tower === tower) && (!floor || String(b.floor) === floor));
  }, [data.brands, query, tower, floor]);

  const categories = useMemo(
    () => data.categories.map((name) => ({ name, count: base.filter((b) => b.category === name).length })),
    [data.categories, base]);

  const results = useMemo(() => {
    const list = selected.length ? base.filter((b) => selected.includes(b.category)) : base;
    return [...list].sort((a, b) => a.name.localeCompare(b.name, locale) * (sort === "asc" ? 1 : -1));
  }, [base, selected, sort, locale]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // El origen explícito permite volver al Home incluso si el detalle se abrió en otra pestaña.
  function closeDetail() {
    setActive(null);
    if (fromHome) router.replace(`${localePath(locale)}#marcas-destacadas`);
  }

  return (
    <>
      <BrandsHero image={data.hero.image} query={query} onQuery={reset(setQuery)} t={t} />

      <div id="resultados" className="mx-auto grid max-w-[1440px] scroll-mt-28 gap-6 px-4 py-10 lg:grid-cols-[clamp(185px,20vw,260px)_minmax(0,1fr)] lg:px-8">
        <BrandsSidebar categories={categories} total={base.length} selected={selected} promos={data.promos}
          onToggle={toggleCategory} onClear={() => { setSelected([]); setPage(1); }} t={t} />

        <section aria-label={t.allBrands} className="min-w-0 lg:col-start-2 lg:row-start-1">
          <BrandFilters towers={towers} floors={floors} tower={tower} floor={floor} sort={sort}
            onTower={reset(setTower)} onFloor={reset(setFloor)} onSort={reset(setSort)} t={t} />

          {visible.length ? (
            <ul className="mt-5 grid gap-4 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {/* La tarjeta se amplía sin cambiar la cuadrícula, salvo con movimiento reducido. */}
              {visible.map((b) => (
                <li key={b.id} className="relative flex min-w-0 hover:z-10 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-[1.03]"><BrandCard brand={b} label={tBrands.location} locale={locale} floorLabel={t.floorWord} localLabel={t.local} className="w-full" onSelect={setActive} /></li>
              ))}
            </ul>
          ) : (
            <p className="mt-16 text-center text-lg text-muted">{t.empty}</p>
          )}

        </section>

        {/* La página de resultados termina con las tarjetas. El paginador queda fuera del límite del lateral. */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:col-start-2 lg:row-start-2 lg:min-h-12">
          <p className="text-sm text-muted md:text-base">
            {t.showing.replace("{shown}", visible.length).replace("{total}", results.length)}
          </p>
          <Pagination page={current} totalPages={totalPages} onChange={(p) => { setPage(p); document.getElementById("resultados")?.scrollIntoView({ behavior: "smooth" }); }} t={t} />
        </div>
      </div>

      <BrandModal brand={active} onClose={closeDetail} t={t} locale={locale} fromHome={fromHome} />
    </>
  );
}