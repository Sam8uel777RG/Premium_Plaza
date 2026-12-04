"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Intervalo entre imágenes. El catálogo puede tener cualquier número de banners.
const ROTATION_INTERVAL = 5000;

/**
 * Alterna los banners encontrados en la carpeta y permite seleccionarlos con las líneas.
 * La selección manual no detiene la rotación. Se respeta el movimiento reducido.
 * @param {{promos: Array<{id: string|number, image: string, alt: string, preview?: boolean}>, t: object}} props Imágenes disponibles y textos del directorio.
 */
export default function PromoBanner({ promos, t }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (promos.length < 2) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Cada imagen recibe dos segundos completos, incluso tras elegirla con una línea.
    const timer = window.setInterval(() => {
      if (!preference.matches && !document.hidden) setActive((current) => (current + 1) % promos.length);
    }, ROTATION_INTERVAL);
    return () => window.clearInterval(timer);
  }, [promos.length, active]);

  if (!promos.length) return null;

  // El índice vuelve a la primera posición si cambia el número de imágenes.
  const currentIndex = active % promos.length;

  return (
    <section aria-label={t.promoCarousel} className="relative mt-5">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-brand-purple">
        {promos.map((promo, index) => (
          <figure key={promo.id} aria-hidden={currentIndex !== index}
            className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-500 ${currentIndex === index ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <Image src={promo.image} alt={promo.alt} fill sizes="260px" className="object-cover" />
            {promo.preview && <figcaption className="absolute inset-x-0 bottom-0 bg-ink/80 p-3 text-center text-sm font-semibold text-white">{t.promoPreview}</figcaption>}
          </figure>
        ))}
      </div>
      {/* Los indicadores quedan fuera del alto que limita el borde inferior de la imagen. */}
      <div className="absolute inset-x-0 top-full mt-1 flex justify-center-safe gap-1 overflow-x-auto">
        {promos.map((promo, index) => (
          <button key={promo.id} type="button" aria-label={`${t.promoSlide} ${index + 1}`} aria-pressed={currentIndex === index}
            onClick={() => setActive(index)} className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-brand-blue">
            <span aria-hidden="true" className={`h-[7px] rounded-full motion-safe:transition-all ${currentIndex === index ? "w-10 bg-brand-purple" : "w-5 bg-[#C4C4C4]"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
