import { ChevronLeft, ChevronRight } from "lucide-react";

function windowed(page, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.min(Math.max(page - 2, 1), total - 4);
  return Array.from({ length: 5 }, (_, i) => start + i);
}

export default function Pagination({ page, totalPages, onChange, t }) {
  // Una sola página muestra el número 1 y desactiva ambas flechas.
  if (totalPages < 1) return null;
  const arrow = "flex h-7 w-7 items-center justify-center rounded text-brand-blue disabled:opacity-30";
  return (
    <nav aria-label="Paginación" className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5DDE2] bg-white px-2 py-1.5">
      <button className={arrow} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label={t.prev}><ChevronLeft size={16} /></button>
      {windowed(page, totalPages).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          aria-label={`${t.page} ${n}`}
          aria-current={n === page ? "page" : undefined}
          className={`h-7 w-7 rounded text-xs font-bold ${n === page ? "bg-brand-blue text-white" : "bg-[#DCE4E9] text-brand-blue hover:bg-[#c8d4db]"}`}
        >
          {n}
        </button>
      ))}
      <button className={arrow} disabled={page === totalPages} onClick={() => onChange(page + 1)} aria-label={t.next}><ChevronRight size={16} /></button>
    </nav>
  );
}