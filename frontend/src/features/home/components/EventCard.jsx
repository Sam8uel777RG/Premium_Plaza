import Link from "next/link";
import { localePath } from "@/utils/Locale";

/** Renderiza la tarjeta destacada o compacta del evento según su posición en la lista. */
/**
 * @param {object} props
 * @param {{id: string|number, title: string, description: string, day: string|number, month: string, image?: string|null}} props.event Datos visibles del evento.
 * @param {string} props.label Texto del enlace de detalle.
 * @param {string} props.locale Idioma que se usa para construir el destino.
 * @param {boolean} [props.expanding] Muestra el contenido destacado durante la transición, antes de cambiar el ancho definitivo.
 * @param {boolean} [props.duplicate] Identifica las tarjetas visuales que rellenan el extremo derecho.
 * @param {boolean} [props.featured] Activa la variante amplia con descripción. En móvil la tarjeta compacta también es más estrecha para que se aprecie el crecimiento al avanzar.
 */
export default function EventCard({ event, label, locale, featured, expanding = false, duplicate = false }) {
  const date = (
    <div data-event-date className="flex shrink-0 flex-col items-center justify-center rounded-lg bg-brand-blue px-3 py-1 text-center font-semibold leading-none text-white">
      <span className="text-2xl">{event.day}</span><span className="text-2xl">{event.month}</span>
    </div>
  );
  return (
    <article inert={duplicate || expanding || undefined} className={`event-card shrink-0 overflow-hidden rounded-card bg-white shadow-card ${featured ? "w-[min(300px,78vw)] md:w-[400px]" : "w-[min(190px,58vw)] md:w-[210px]"}`}>
      {/* La misma proporción en ambas variantes mantiene el encuadre al animar el ancho. */}
      <div data-event-image className="aspect-[7/5] w-full overflow-hidden bg-[#D9D9D9]">
        {event.image && <img src={event.image} alt={event.title} loading="lazy" className="block h-full w-full object-cover object-center" />}
      </div>
      <div className="p-4 text-center">
        {featured || expanding ? (
          <>
            <h3 className="text-lg font-semibold">{event.title}</h3>
            <div className="mt-3 flex items-center gap-4 text-left">
              {date}
              <p data-event-reveal className="text-base text-muted">{event.description}</p>
            </div>
            <Link data-event-reveal href={localePath(locale, `eventos?evento=${event.id}`)} className="mt-4 block rounded-md bg-brand-blue py-1.5 text-xl font-semibold text-white hover:bg-[#003a5a]">
              {label}
            </Link>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 py-2">
            {/* El espacio vertical extra solo se aplica al contenido compacto. */}
            {date}
            <h3 className="text-xs font-semibold">{event.title}</h3>
          </div>
        )}
      </div>
    </article>
  );
}