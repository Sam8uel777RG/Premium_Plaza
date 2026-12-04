import { ChevronLeft, ChevronRight } from "lucide-react";
import { monthGrid, monthLabel, weekdayLabels, addMonths } from "@/utils/dates";

/** Mantiene visibles los siete días incluso en pantallas estrechas. */
export default function EventCalendar({ month, onMonth, dotsByDay, today, selected, onSelect, categories, t, locale }) {
  const cells = monthGrid(month);
  const color = Object.fromEntries(categories.map((c) => [c.id, c.color]));
  const arrow = "flex size-9 shrink-0 items-center justify-center rounded-full border border-brand-blue text-brand-blue hover:bg-surface";

  return (
    <section className="mx-auto mt-10 max-w-[850px] px-4">
      <div className="rounded-[18px] bg-[#EFEFEF] px-4 py-6 shadow-[0_4px_10px_rgb(0_0_0/0.25)] md:px-12">
        <div className="mx-auto flex w-fit items-center max-w-full gap-2 rounded-full border border-brand-blue bg-white px-2 py-1">
          <button className={arrow} onClick={() => onMonth(addMonths(month, -1))} aria-label={t.prevMonth}><ChevronLeft /></button>
          <h3 aria-live="polite" className="min-w-0 px-1 text-center text-base font-semibold md:min-w-40 md:text-xl">{monthLabel(month, locale)}</h3>
          <button className={arrow} onClick={() => onMonth(addMonths(month, 1))} aria-label={t.nextMonth}><ChevronRight /></button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl bg-white pb-3">
          <div>
            <div className="grid grid-cols-7 rounded-t-lg bg-brand-blue py-2 text-center text-[clamp(0.46rem,1.65vw,0.8rem)] font-semibold text-white">
              {weekdayLabels(locale).map((d) => <span key={d}>{d}</span>)}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1 px-2 sm:gap-2 sm:px-3">
              {cells.map((c) => {
                const dots = dotsByDay[c.iso] ?? [];
                const isToday = c.iso === today, isSel = c.iso === selected;
                return (
                  <button key={c.iso} onClick={() => dots.length && onSelect(isSel ? null : c.iso)}
                    aria-pressed={isSel}
                    aria-label={`${c.iso}${dots.length ? `, ${dots.length}` : ""}`}
                    className={`flex h-9 min-w-0 flex-col md:h-12 items-center justify-center rounded-md border border-[#BDBDBD] bg-white ${dots.length ? "cursor-pointer hover:border-brand-blue" : "cursor-default"}`}>
                    <span className={`flex size-6 items-center justify-center rounded-full text-sm font-medium md:size-8 md:text-lg ${isSel ? "bg-slate-blue text-white" : isToday ? "bg-brand-blue text-white" : ""}`}>
                      {c.day}
                    </span>
                    <span className="flex h-1.5 gap-0.5">
                      {dots.slice(0, 4).map((id) => <i key={id} className="size-1 rounded-full sm:size-1.5" style={{ background: color[id] }} />)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
          {categories.map((c) => (
            <li key={c.id} className="flex items-center gap-2 text-xs font-semibold md:text-sm" style={{ color: c.color }}>
              <i className="size-3 shrink-0 rounded-full" style={{ background: c.color }} aria-hidden /> {t.categories[c.id]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}