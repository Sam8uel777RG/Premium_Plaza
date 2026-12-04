import EventsView from "@/features/events/events-view";
import { getDictionary } from "@/locales";
import { getEventsData } from "@/services/events";

/** Abre la agenda del idioma activo y toma el mes de la URL o del calendario de Colombia. */
export default async function EventsPage({ params, searchParams }) {
  const [{ locale }, { mes }] = await Promise.all([params, searchParams]);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date());
  const initialMonth = typeof mes === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(mes)
    ? mes
    : today.slice(0, 7);

  return <EventsView data={await getEventsData()} t={getDictionary(locale).eventsPage} locale={locale} today={today} initialMonth={initialMonth} />;
}
