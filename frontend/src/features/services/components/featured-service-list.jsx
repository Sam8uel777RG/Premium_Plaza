"use client";

import { useEffect, useRef } from "react";
import FeaturedService from "./featured-service";

const STACK_MEDIA = "(min-height: 36rem) and (prefers-reduced-motion: no-preference)";

/** Vincula la revelación horizontal de cada foto entrante con su avance sobre la tarjeta fijada. */
export default function FeaturedServiceList({ services, t }) {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    // La primera tarjeta abre el bloque con la foto a tamaño completo.
    const incoming = Array.from(list.children).slice(1);
    const motion = window.matchMedia(STACK_MEDIA);
    let frame = 0;

    function updateReveal() {
      frame = 0;
      const stickyTop = motion.matches && incoming.length ? parseFloat(getComputedStyle(incoming[0]).top) : NaN;

      // Lee las posiciones antes de aplicar cambios visuales. El marco conserva su tamaño.
      const hiddenWidths = incoming.map((card) => {
        if (!Number.isFinite(stickyTop)) return 0;
        const { top, height } = card.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, 1 - (top - stickyTop) / Math.max(height, 1)));
        // El borde visible empieza en el lado izquierdo y recorre todo el ancho de la foto.
        return 100 * (1 - progress);
      });
      incoming.forEach((card, index) => card.style.setProperty("--service-photo-hidden", `${hiddenWidths[index]}%`));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateReveal);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(list);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    motion.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motion.removeEventListener("change", scheduleUpdate);
    };
  }, [services]);

  return (
    <ul ref={listRef} className="isolate mx-auto mt-6 grid max-w-[1200px] gap-4 motion-safe:[@media(min-height:36rem)]:auto-rows-fr md:mt-8 md:gap-6">
      {services.map((service) => (
        <li key={service.id} className="focus-within:z-10 motion-safe:[@media(min-height:36rem)]:sticky motion-safe:[@media(min-height:36rem)]:top-28">
          <FeaturedService service={service} t={t} />
        </li>
      ))}
    </ul>
  );
}
