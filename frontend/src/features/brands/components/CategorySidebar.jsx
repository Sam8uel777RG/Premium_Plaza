import { useState, useSyncExternalStore } from "react";
import Pagination from "@/components/ui/pagination";
import { ChevronUp } from "lucide-react";

const desktopQuery = "(min-width: 64rem)";

function subscribeToViewport(onChange) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const isDesktop = () => window.matchMedia(desktopQuery).matches;
const getServerViewport = () => false;

/**
 * Agrupa los filtros por categoría. Los contadores reflejan la búsqueda,
 * la torre y el piso actuales. La paginación conserva las categorías seleccionadas.
 */
export default function CategorySidebar({ categories, total, selected, onToggle, onClear, t }) {
  const pageSize = useSyncExternalStore(subscribeToViewport, isDesktop, getServerViewport) ? 18 : 9;
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(categories.length / pageSize));
  const current = Math.min(page, totalPages);
  const visible = categories.slice((current - 1) * pageSize, current * pageSize);

  return (
    <details open className="group rounded-2xl border border-slate-blue bg-white p-4">
      <summary className="flex cursor-pointer list-none items-center justify-between border-l-4 border-accent pl-3 text-lg font-bold text-brand-purple [&::-webkit-details-marker]:hidden">
        {t.categories}
        <ChevronUp size={18} className="rotate-180 group-open:rotate-0" aria-hidden />
      </summary>
      {/* El hover da respuesta visual solo cuando hay categorías seleccionadas. */}
      <button type="button" aria-pressed={selected.length === 0} onClick={onClear}
        className="mt-3 flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-semibold text-brand-blue transition-colors aria-[pressed=false]:hover:bg-surface aria-[pressed=false]:hover:text-brand-purple aria-pressed:bg-brand-blue aria-pressed:text-white">
        {t.allBrands}<span>{total}</span>
      </button>
      <ul className="mt-2 grid max-h-72 gap-px overflow-y-auto lg:max-h-none">
        {visible.map(({ name, count }) => (
          <li key={name}>
            <label className="flex cursor-pointer items-center gap-2 rounded px-1 py-1.5 text-sm hover:bg-surface">
              <input type="checkbox" checked={selected.includes(name)} onChange={() => onToggle(name)} className="size-4 shrink-0 accent-brand-blue" />
              <span className="min-w-0 flex-1">{name}</span><span className="tabular-nums text-slate-600">{count}</span>
            </label>
          </li>
        ))}
      </ul>
      {totalPages > 1 && (
        <div className="mt-3 flex justify-center">
          <Pagination page={current} totalPages={totalPages} onChange={setPage} t={t} />
        </div>
      )}
    </details>
  );
}
