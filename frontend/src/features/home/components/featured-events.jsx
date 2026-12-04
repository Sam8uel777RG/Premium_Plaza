"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { localePath } from "@/utils/Locale";
import EventCard from "./EventCard";

/**
 * La flecha promueve el evento siguiente. La tarjeta actual sale por la
 * izquierda y se agrega al final al terminar el movimiento.
 * @param {{events: Array<object>, t: object, locale: string}} props Eventos, textos e idioma de los enlaces.
 */
export default function FeaturedEvents({ events, t, locale }) {
  const track = useRef(null);
  const motion = useRef([]);
  const touchStart = useRef(null);
  const [active, setActive] = useState(0);
  const [advancing, setAdvancing] = useState(false);
  const orderedEvents = [...events.slice(active), ...events.slice(0, active)];
  // Estas tarjetas rellenan el extremo derecho durante el avance.
  const trailingEvents = orderedEvents.length > 1 ? orderedEvents.slice(0, 2) : [];

  useEffect(() => () => {
    // Al salir del Home, cancela los movimientos pendientes del riel.
    motion.current.forEach((animation) => animation.cancel());
  }, []);

  async function next() {
    const rail = track.current;
    if (!rail || events.length < 2 || motion.current.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive((index) => (index + 1) % events.length);
      return;
    }

    const [outgoing, incoming] = rail.children;
    const distance = incoming.offsetLeft - outgoing.offsetLeft;
    const compactWidth = incoming.offsetWidth;
    const compactDate = incoming.querySelector("[data-event-date]").getBoundingClientRect();
    const compactCard = incoming.getBoundingClientRect();
    const options = { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" };

    // Monta el contenido completo antes de animar y conserva el ancho compacto al inicio.
    flushSync(() => setAdvancing(true));
    const date = incoming.querySelector("[data-event-date]");
    const expandedDate = date.getBoundingClientRect();
    const expandedCard = incoming.getBoundingClientRect();
    const dateX = compactDate.left - compactCard.left - (expandedDate.left - expandedCard.left);
    const dateY = compactDate.top - compactCard.top - (expandedDate.top - expandedCard.top);

    // La imagen sigue el ancho de la tarjeta con su proporción fija. La fecha parte de
    // su posición compacta y llega al lado izquierdo del bloque de descripción.
    const animations = [
      rail.animate([{ transform: "translateX(0)" }, { transform: `translateX(-${distance}px)` }], options),
      outgoing.animate([{ opacity: 1 }, { opacity: 0 }], options),
      incoming.animate([{ width: `${compactWidth}px` }, { width: `${outgoing.offsetWidth}px` }], options),
      date.animate(
        [{ transform: `translate(${dateX}px, ${dateY}px)` }, { transform: "translate(0, 0)" }],
        options
      ),
      ...[...incoming.querySelectorAll("[data-event-reveal]")].map((element) =>
        element.animate([{ opacity: 0 }, { opacity: 0, offset: 0.2 }, { opacity: 1 }], options)
      ),
    ];
    motion.current = animations;

    try {
      await Promise.all(animations.map((animation) => animation.finished));
      // Confirma el nuevo orden antes de limpiar las transformaciones para evitar un salto visible.
      flushSync(() => {
        setActive((index) => (index + 1) % events.length);
        setAdvancing(false);
      });
    } catch {
      // La cancelación al desmontar ya deja de mostrar el carrusel.
    } finally {
      animations.forEach((animation) => animation.cancel());
      motion.current = [];
    }
  }

  return (
    // En tablet el texto pasa encima para que la tarjeta destacada quepa completa.
    <section className="mx-auto grid max-w-[1440px] gap-6 px-4 py-8 md:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] lg:gap-8 lg:px-[45px] lg:py-10">
      <div className="lg:border-r lg:border-slate-blue/60 lg:pr-8">
        <p className="text-sm font-bold uppercase text-slate-blue md:text-base">{t.kicker}</p>
        <h2 className="mt-2 text-[clamp(1.85rem,5vw,2.5rem)] font-bold leading-tight text-brand-blue md:text-[40px]">
          {t.title[0]}<br />{t.title[1]}
        </h2>
        <p className="mt-4 max-w-[40rem] lg:mt-6 lg:max-w-[330px] text-sm font-medium text-[#444]">{t.p1}</p>
        <p className="mt-4 max-w-[40rem] lg:mt-6 lg:max-w-[330px] text-sm font-medium text-[#444]">{t.p2}</p>
        {/* La ampliación del botón respeta la preferencia de movimiento reducido. */}
        <Link href={localePath(locale, "eventos")} className="motion-safe:transition-[scale,color,background-color] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-105 mt-8 inline-flex items-center gap-4 rounded-xl bg-ink px-6 py-4 text-lg font-semibold text-white hover:bg-black md:text-xl">
          {t.cta} <ArrowRight aria-hidden />
        </Link>
      </div>

      <div className="relative min-w-0">
        <div
          className="touch-pan-y overflow-hidden px-1 pb-4 pt-4"
          onTouchStart={(event) => {
            const { clientX, clientY } = event.touches[0];
            touchStart.current = { clientX, clientY };
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            // Un gesto hacia la izquierda usa el mismo avance que la flecha.
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;
            const { clientX, clientY } = event.changedTouches[0];
            if (start.clientX - clientX > 45 && start.clientX - clientX > Math.abs(start.clientY - clientY)) next();
          }}
        >
          <div ref={track} className="relative flex items-end gap-5">
            {orderedEvents.map((event, index) => (
              <EventCard key={event.id} event={event} label={t.view} locale={locale} featured={index === 0} expanding={advancing && index === 1} />
            ))}
            {trailingEvents.map((event) => (
              <EventCard key={`trailing-${event.id}`} event={event} label={t.view} locale={locale} duplicate />
            ))}
          </div>
        </div>
        {events.length > 1 && (
          <button type="button" onClick={next} aria-disabled={advancing} aria-label={t.next} className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-blue shadow-card hover:bg-surface">
            <ChevronRight aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}