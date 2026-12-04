"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import { localePath } from "@/utils/Locale";
import BrandCard from "./BrandCard";
import BrandModal from "@/features/brands/components/brand-modal";

// Tiempo entre avances automáticos en milisegundos. Cada avance centra una sola tarjeta.
const ADVANCE_INTERVAL = 2000;

// Duración del movimiento entre tarjetas. Se limita cuando el intervalo es menor.
const SLIDE_DURATION = 480;

/**
 * @param {HTMLElement} rail Lista desplazable con tarjetas del mismo ancho.
 * @returns {number} Distancia en píxeles entre dos tarjetas consecutivas. Con menos de dos devuelve cero.
 */
function getCardStep(rail) {
  return rail.children[1]?.offsetLeft - rail.children[0]?.offsetLeft || 0;
}

/**
 * @param {HTMLElement} rail Lista cuyo scrollLeft indica la posición actual.
 * @param {number} total Cantidad de tarjetas renderizadas.
 * @returns {number} Índice más cercano al centro, limitado a los extremos de la lista.
 */
function getCenteredIndex(rail, total) {
  const step = getCardStep(rail);
  return step ? Math.max(0, Math.min(total - 1, Math.round(rail.scrollLeft / step))) : 0;
}

/**
 * Identifica la tarjeta que pasa por el borde izquierdo. A medida que sale,
 * la reduce, la desplaza hacia la tarjeta siguiente y la vuelve transparente.
 * Solo actualiza una tarjeta para que el coste no dependa del tamaño de la lista.
 */
function updateExitCard(rail, previousCard) {
  const step = getCardStep(rail);
  const width = rail.children[0]?.offsetWidth ?? 0;
  if (!step || !width) return null;

  const inset = (rail.clientWidth - width) / 2;
  // En pantallas estrechas, la tarjeta centrada queda cerca del borde.
  // Limitar el inicio a la mitad del margen evita aplicar la salida sobre ella.
  const start = Math.min(48, width * 0.2, Math.max(0, inset / 2));
  const distance = rail.scrollLeft - inset + start;
  const index = Math.floor(distance / step);
  const card = rail.children[index] ?? null;

  if (previousCard && previousCard !== card) {
    previousCard.style.removeProperty("--exit-progress");
    delete previousCard.dataset.exiting;
  }
  if (card) {
    const progress = Math.min(1, Math.max(0, (distance - index * step) / (start + width * 0.72)));
    card.style.setProperty("--exit-progress", String(progress));
    card.dataset.exiting = "true";
  }
  return card;
}

/**
 * Alinea una tarjeta con el centro del riel. La primera tarjeta sirve de
 * referencia porque el relleno lateral ya la sitúa en el centro.
 */
function scrollToCard(rail, index, behavior) {
  const card = rail.children[index];
  if (card) rail.scrollTo({ left: card.offsetLeft - rail.children[0].offsetLeft, behavior });
}

/**
 * Mueve la posición al mismo índice de marca dentro de la copia central.
 * Las tarjetas de alrededor conservan su orden, por lo que el ajuste instantáneo
 * se hace entre posiciones visualmente equivalentes.
 */
function recenterLoop(rail, total) {
  const current = getCenteredIndex(rail, total * 3);
  const normalized = total + (current % total);
  if (current !== normalized) scrollToCard(rail, normalized, "instant");
  return normalized;
}

// La tarjeta activa sigue el desplazamiento real, incluso al deslizar con el dedo.
/**
 * @param {object} props
 * @param {Array<object>} props.brands Tarjetas de marcas, en el orden de reproducción.
 * @param {Array<object>} props.brandDetails Fichas completas del directorio.
 * @param {object} props.detailCopy Etiquetas del modal compartido.
 * @param {object} props.t Textos de la sección y del enlace al directorio.
 * @param {string} props.locale Idioma de los enlaces de las tarjetas y el directorio.
 */
export default function FeaturedBrands({ brands, brandDetails, t, detailCopy, locale }) {
  const total = brands.length;
  const canLoop = total > 1;
  // La serie original queda entre dos copias para enlazar hacia ambos lados.
  const cards = canLoop ? [...brands, ...brands, ...brands] : brands;
  const track = useRef(null);
  const animation = useRef(null);
  const exitCard = useRef(null);
  const [center, setCenter] = useState(canLoop ? total : 0);
  const [focused, setFocused] = useState(false);
  const [activeBrand, setActiveBrand] = useState(null);

  // Los slugs coinciden entre Home y directorio aunque los ID de ejemplo difieran.
  function openDetail(brand) {
    const detail = brandDetails.find((item) => brand.slug ? item.slug === brand.slug : item.id === brand.id);
    setActiveBrand(detail ? { ...brand, ...detail, image: detail.image ?? brand.image } : brand);
  }

  // En móvil, comienza en la marca del medio de la lista original. Las copias
  // de prueba comparten identificador y no cuentan para elegir esa posición.
  // Al terminar un desplazamiento, se normaliza la posición salvo si hay foco.
  useLayoutEffect(() => {
    const rail = track.current;
    if (!rail || !canLoop) return;
    const mobile = window.matchMedia("(width < 48rem)");
    const uniqueIds = [...new Set(brands.map((brand) => brand.id))];
    const middleId = uniqueIds[Math.floor(uniqueIds.length / 2)];
    const middleIndex = brands.findIndex((brand) => brand.id === middleId);
    const alignStart = () => scrollToCard(rail, total + (mobile.matches ? middleIndex : 0), "instant");
    alignStart();
    mobile.addEventListener("change", alignStart);
    const onScrollEnd = () => {
      if (animation.current === null && !rail.contains(document.activeElement)) {
        recenterLoop(rail, total);
      }
    };
    rail.addEventListener("scrollend", onScrollEnd);
    return () => {
      rail.removeEventListener("scrollend", onScrollEnd);
      mobile.removeEventListener("change", alignStart);
    };
  }, [brands, canLoop, total]);

  // El intervalo marca cuándo empieza cada avance. La animación tiene su propia
  // duración para que el navegador no decida una velocidad distinta para cada paso.
  useEffect(() => {
    const rail = track.current;
    if (!rail || total < 2 || focused || activeBrand) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const duration = Math.min(SLIDE_DURATION, ADVANCE_INTERVAL * 0.75);

    function stopAnimation() {
      if (animation.current === null) return;
      window.cancelAnimationFrame(animation.current);
      animation.current = null;
      rail.style.removeProperty("scroll-snap-type");
    }

    const interval = window.setInterval(() => {
      if (preference.matches || document.hidden || animation.current !== null) return;
      const current = recenterLoop(rail, total);
      const firstCard = rail.children[0];
      const nextCard = rail.children[current + 1];
      const from = rail.scrollLeft;
      const to = nextCard.offsetLeft - firstCard.offsetLeft;
      const start = performance.now();

      // Durante el avance se desactiva el encaje para permitir posiciones intermedias.
      // Al llegar a la tarjeta siguiente se restaura el encaje para el deslizamiento manual.
      rail.style.scrollSnapType = "none";
      function advance(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = progress * progress * (3 - 2 * progress);
        rail.scrollTo({ left: from + (to - from) * eased, behavior: "instant" });
        if (progress < 1) {
          animation.current = window.requestAnimationFrame(advance);
          return;
        }
        stopAnimation();
        recenterLoop(rail, total);
      }
      animation.current = window.requestAnimationFrame(advance);
    }, ADVANCE_INTERVAL);

    return () => {
      window.clearInterval(interval);
      stopAnimation();
    };
  }, [total, focused, activeBrand]);

  if (!total) return null;

  return (
    <section id="marcas-destacadas" className="w-full min-w-0 scroll-mt-28 py-10">
      <div className="mx-auto max-w-[1440px] px-4 md:px-[45px]">
        <SectionTitle title={t.title} kicker={t.kicker} sub={t.sub} />
      </div>
      <div className="mx-auto w-full max-w-[1320px] md:w-[calc(100%_-_5rem)] [container-type:inline-size]">
        {/* El ancho de la tarjeta usa el contenedor como referencia para contar
            cinco tarjetas y cuatro separaciones en escritorio, y tres en tablet.
            En móvil, el riel llega a los bordes y las tarjetas se solapan para
            mostrar las vecinas. Solo en pantallas muy estrechas se reduce el ancho central.
            El relleno centra las tarjetas de los extremos. El foco pausa el avance.
            La máscara difumina solo el borde izquierdo y oculta restos de sombra al salir. */}
        <ul
          ref={track}
          aria-label={t.title}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
          onScroll={(event) => {
            const rail = event.currentTarget;
            setCenter(getCenteredIndex(rail, cards.length));
            exitCard.current = updateExitCard(rail, exitCard.current);
          }}
          className="no-scrollbar mt-4 flex w-full snap-x snap-mandatory gap-0 overflow-x-auto md:gap-6 overscroll-x-contain py-7 [mask-image:linear-gradient(to_right,transparent,black_clamp(6px,1.4vw,20px),black)] [--card-width:min(280px,calc(100cqw_-_5.5rem))] [padding-inline:calc((100cqw_-_var(--card-width))_/_2)] md:[--card-width:calc((100cqw_-_3rem)_/_3)] xl:[--card-width:calc((100cqw_-_6rem)_/_5)]"
        >
          {cards.map((brand, index) => (
            <li
              key={`${brand.id}-${index}`}
              data-centered={index === center}
              className="relative z-[1] flex w-[var(--card-width)] flex-none snap-center rounded-card origin-center max-md:-me-6 max-md:last:me-0 data-[exiting=true]:z-0 motion-safe:data-[exiting=true]:[transform:translateX(calc(var(--exit-progress)*7rem))_scale(calc(1_-_var(--exit-progress)*0.23))] data-[exiting=true]:[opacity:calc(1_-_var(--exit-progress))] transition-[scale,box-shadow] duration-[450ms] ease-in-out data-[centered=true]:z-10 data-[centered=true]:scale-[1.08] --shadow-card-hover: 0 4px 10px rgb(0 0 0 / 0.16); motion-reduce:transition-none"
            >
              {/* La escala centrada del riel mueve ambos bordes a la vez.
                  La tarjeta interior se eleva con el cursor sin afectar el avance. */}
              <BrandCard
                brand={brand}
                label={t.location}
                onSelect={openDetail}
                locale={locale}
                className="w-full transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none"
              />
            </li>
          ))}
        </ul>

      </div>
      <div className="mt-5 text-center">
        {/* El enlace usa el azul institucional. La ampliación respeta la preferencia de movimiento reducido. */}
        <Link href={localePath(locale, "marcas")} className="inline-flex items-center justify-center rounded-2xl bg-brand-blue px-6 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-105">
          {t.all}
        </Link>
      </div>
      {/* El diálogo comparte el Home como fondo y se cierra sin cambiar de ruta. */}
      <BrandModal brand={activeBrand} onClose={() => setActiveBrand(null)} t={detailCopy} locale={locale} fromHome />
    </section>
  );
}
