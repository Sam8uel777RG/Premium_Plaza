"use client";
import { useMemo, useState } from "react";
import { addMonths, monthKey, monthLabel, overlapsMonth, coversDay, monthGrid } from "@/utils/dates";
import EventsHero from "./components/events-hero";
import EventsToolbar from "./components/events-toolbar";
import EventsFilters from "./components/events-filters";
import AgendaList from "./components/agenta-list";
import EventCalendar from "./components/event-calendar";
import FeaturedMonthEvents from "./components/featuredmonth-events";
import EventModal from "./components/event-modal";

const PAGE_SIZE = 4;
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Comparte los filtros y el mes seleccionado entre la agenda y el calendario. */
export default function EventsView({ data, t, locale, today, initialMonth }) {
  const [view, setView] = useState("agenda");
  const [month, setMonth] = useState(initialMonth);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedDay, setSelectedDay] = useState(null);
  const [active, setActive] = useState(null);

  const change = (fn) => (v) => { fn(v); setPage(1); setSelectedDay(null); };

  // Meses disponibles: los de los eventos + el mes actual y el siguiente
  const months = useMemo(() => {
    const keys = new Set([initialMonth, addMonths(initialMonth, 1), monthKey(today)]);
    data.events.forEach((e) => { keys.add(monthKey(e.startDate)); keys.add(monthKey(e.endDate)); });
    keys.add(month);
    return [...keys].sort().map((key) => ({ key, label: monthLabel(key, locale) }));
  }, [data.events, initialMonth, today, month, locale]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return data.events.filter((e) =>
      (category === "all" || e.category === category) && (!q || norm(`${e.title} ${e.description}`).includes(q)));
  }, [data.events, category, query]);

  const monthEvents = useMemo(
    () => filtered.filter((e) => overlapsMonth(e, month)).sort((a, b) => a.startDate.localeCompare(b.startDate)),
    [filtered, month]);

  // Agenda
  const totalPages = Math.max(1, Math.ceil(monthEvents.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageEvents = monthEvents.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const nextId = monthEvents.find((e) => e.endDate >= today)?.id;

  // Calendario: categorías con evento por día (incluye días de meses vecinos)
  const dotsByDay = useMemo(() => {
    const map = {};
    monthGrid(month).forEach(({ iso }) => {
      const ids = [...new Set(filtered.filter((e) => coversDay(e, iso)).map((e) => e.category))];
      if (ids.length) map[iso] = ids;
    });
    return map;
  }, [filtered, month]);

  const featured = selectedDay ? filtered.filter((e) => coversDay(e, selectedDay)) : monthEvents;
  const activeColor = data.categories.find((c) => c.id === active?.category)?.color;

  return (
    <>
      <EventsHero image={data.hero.image} t={t} />
      <EventsToolbar view={view} onView={setView} month={month} months={months} onMonth={change(setMonth)} t={t} />
      <EventsFilters categories={data.categories} category={category} onCategory={change(setCategory)} query={query} onQuery={change(setQuery)} t={t} />

      {view === "agenda" ? (
        <AgendaList events={pageEvents} total={monthEvents.length} nextId={nextId} page={current} totalPages={totalPages}
          onPage={setPage} t={t} locale={locale} onOpen={setActive} />
      ) : (
        <>
          <EventCalendar month={month} onMonth={change(setMonth)} dotsByDay={dotsByDay} today={today} selected={selectedDay}
            onSelect={setSelectedDay} categories={data.categories} t={t} locale={locale} />
          <FeaturedMonthEvents events={featured} categories={data.categories} t={t} locale={locale} onOpen={setActive} />
        </>
      )}

      <EventModal event={active} color={activeColor} onClose={() => setActive(null)} t={t} locale={locale} />
    </>
  );
}