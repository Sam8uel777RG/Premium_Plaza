import Pagination from "@/components/ui/pagination";
import EventCard from "./event-card";

const pad = (n) => String(n).padStart(2, "0");

/** La agenda presenta hasta cuatro eventos en una cuadrícula de dos columnas en escritorio. */
export default function AgendaList({ events, total, nextId, page, totalPages, onPage, t, locale, onOpen }) {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-12 pt-7 md:px-10 md:pt-10">
      {events.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 md:gap-6">
          {events.map((e) => (
            <li key={e.id}>
              <EventCard event={e} t={t} locale={locale} onOpen={onOpen}
                badge={e.id === nextId ? { label: t.upcoming, color: "#412063" } : null} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-lg text-muted">{t.empty}</p>
      )}
      <div className="mt-8 flex flex-col items-center gap-2">
        <p className="text-center text-base text-[#666]">
          {t.showing.replace("{shown}", pad(events.length)).replace("{total}", pad(total))}
        </p>
        <Pagination page={page} totalPages={totalPages} onChange={onPage} t={t} large />
      </div>
    </section>
  );
}
