import { useState } from "react";
import { Calendar } from "lucide-react";
import FilterMenu from "@/components/ui/filter-menu";

/** Muestra el selector en Agenda. El calendario conserva sus flechas de navegación. */
export default function EventsToolbar({ view, onView, month, months, onMonth, t }) {
  const [monthOpen, setMonthOpen] = useState(false);
  const isAgenda = view === "agenda";
  const tabClass = "relative flex min-h-10 items-center justify-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold text-ink aria-selected:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue motion-safe:transition-colors md:px-5 md:text-base";

  function selectView(nextView) {
    setMonthOpen(false);
    onView(nextView);
  }

  // Las pestañas conservan su posición al ocultar el selector y la cápsula se mueve dentro de ellas.
  return (
    <div className="relative mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-4 px-4 pt-5 md:px-10 md:pt-7">
      {isAgenda && (
        <div className="order-2 w-full max-w-[320px] sm:w-52 lg:absolute lg:left-6">
          <FilterMenu icon={Calendar} label={t.month} value={month}
            options={months.map(({ key, label }) => ({ value: key, label }))}
            onChange={onMonth} open={monthOpen}
            onToggle={() => setMonthOpen((open) => !open)} onClose={() => setMonthOpen(false)} />
        </div>
      )}
      <div role="tablist" className="relative isolate grid w-full max-w-[600px] grid-cols-2 gap-1 rounded-full border border-brand-blue/60 bg-[#E8EDF0] p-1 sm:w-[min(100%,34rem)]">
        {/* La cápsula permanece montada y recorre un ancho de columna más la separación. */}
        <span aria-hidden className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.375rem)] rounded-full bg-brand-blue motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-in-out ${isAgenda ? "translate-x-0" : "translate-x-[calc(100%+0.25rem)]"}`} />
        <button type="button" role="tab" aria-selected={isAgenda} onClick={() => selectView("agenda")} className={tabClass}>
          {t.agendaView}
        </button>
        <button type="button" role="tab" aria-selected={!isAgenda} onClick={() => selectView("calendar")} className={tabClass}>
          <Calendar size={18} className="hidden shrink-0 sm:block" aria-hidden /> {t.calendarView}
        </button>
      </div>
    </div>
  );
}
