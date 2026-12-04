import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { dateBadge } from "@/utils/dates";
import { localePath } from "@/utils/Locale";

/**
 * La imagen abre el detalle y la insignia identifica el próximo evento o su categoría.
 * Agenda y Calendario comparten la ampliación del 2 % sin alterar el espacio de la tarjeta.
 */
export default function EventCard({ event, badge, t, locale, onOpen }) {
  const d = dateBadge(event, locale);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-[#E3E3E3] bg-white motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-[1.02]">
      <button type="button" onClick={() => onOpen(event)} className="relative block aspect-[2.65/1] w-full overflow-hidden bg-brand-purple text-left" aria-label={event.title}>
        {event.image && <img src={event.image} alt="" loading="lazy" className="h-full w-full object-cover" />}
        {event.imagePreview && <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-1 text-xs text-white">{t.imagePreview}</span>}
        {badge && (
          <span className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white md:text-sm" style={{ background: badge.color }}>
            {badge.label}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-xl bg-brand-blue px-2.5 py-1 text-center text-sm font-bold leading-tight text-white md:text-base">
          <span className="block">{d.top}</span><span className="block">{d.bottom}</span>
        </span>
      </button>

      <div className="flex flex-1 flex-col px-4 py-4 md:px-5">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <h3 className="text-base font-bold text-brand-blue md:text-lg">{event.title}</h3>
          <p className="flex shrink-0 items-center gap-1.5 text-xs font-medium md:text-sm">
            <Clock size={16} aria-hidden className="hidden md:block" /> {event.time}
          </p>
        </div>
        <p className="mt-2 mb-5 text-sm leading-relaxed text-[#444]">{event.description}</p>
        <Link href={localePath(locale, `mapa?evento=${event.id}`)}
          className="mx-auto mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-[#003a5a]">
          <span className="pt-0">{t.viewOnMap}</span> <MapPin size={17} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
