import EventCard from "./event-card";

/** Muestra en un riel los eventos del día seleccionado o del mes. */
export default function FeaturedMonthEvents({ events, categories, t, locale, onOpen }) {
  const color = Object.fromEntries(categories.map((c) => [c.id, c.color]));
  return (
    <section className="mx-auto mt-8 max-w-[1440px] pb-10">
      <h2 className="px-4 text-center text-xl font-bold uppercase md:text-2xl md:leading-tight">
        {t.featuredTitle[0]}<br />{t.featuredTitle[1]}
      </h2>
      {events.length ? (
        <div className="track-scroll mt-6">
          {/* El margen interior deja espacio para ampliar la tarjeta dentro del riel. */}
          <ul className="flex w-max gap-4 px-4 pb-4 pt-2 md:gap-6 md:px-10">
            {events.map((e) => (
              <li key={e.id} className="w-[min(82vw,26rem)] md:w-[min(44vw,37rem)]">
                <EventCard event={e} t={t} locale={locale} onOpen={onOpen}
                  badge={{ label: t.categories[e.category], color: color[e.category] }} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="py-10 text-center text-lg text-muted">{t.empty}</p>
      )}
    </section>
  );
}
