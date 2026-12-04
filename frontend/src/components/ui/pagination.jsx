import { ChevronLeft, ChevronRight } from "lucide-react";

function windowed(page, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.min(Math.max(page - 2, 1), total - 4);
  return Array.from({ length: 5 }, (_, i) => start + i);
}

export default function Pagination({ page, totalPages, onChange, t, large = false }) {
  // Una sola página muestra el número 1 y desactiva ambas flechas.
  if (totalPages < 1) return null;
  // Eventos usa blancos táctiles mayores. El tamaño predeterminado sirve a los filtros compactos.
  const buttonSize = large ? "h-11 w-11 text-sm" : "h-7 w-7 text-xs";
  const arrow = `flex ${buttonSize} items-center justify-center rounded text-brand-blue disabled:opacity-30`;
  return (
    <nav aria-label="Paginación" className={`inline-flex max-w-full items-center rounded-lg border border-[#D5DDE2] bg-white py-1.5 ${large ? "gap-1 px-1.5 [&>button]:min-w-0" : "gap-1.5 px-2"}`}>
      <button type="button" className={arrow} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label={t.prev}><ChevronLeft size={large ? 20 : 16} /></button>
      {windowed(page, totalPages).map((n) => (
        <button
          type="button"
          key={n}
          onClick={() => onChange(n)}
          aria-label={`${t.page} ${n}`}
          aria-current={n === page ? "page" : undefined}
          className={`${buttonSize} rounded font-bold ${n === page ? "bg-brand-blue text-white" : "bg-[#DCE4E9] text-brand-blue hover:bg-[#c8d4db]"}`}
        >
          {n}
        </button>
      ))}
      <button type="button" className={arrow} disabled={page === totalPages} onClick={() => onChange(page + 1)} aria-label={t.next}><ChevronRight size={large ? 20 : 16} /></button>
    </nav>
  );
}
