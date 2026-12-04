"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Tiempo de espera entre cada cambio automático de banner (6 segundos).
const INTERVAL = 6000;

/**
 * Componente encargado de mostrar un carrusel de banners publicitarios.
 *
 * Permite la navegación automática y manual entre imágenes,
 * pausa la reproducción al pasar el cursor sobre el carrusel
 * y respeta las preferencias de movimiento reducido del usuario.
 *
 * @param {Object} props - Propiedades del componente.
 * @param {Array<Object>} props.banners - Lista de banners disponibles.
 * @param {string|number} props.banners[].id - Identificador único del banner.
 * @param {string} props.banners[].image - URL de la imagen del banner.
 * @param {string} props.banners[].alt - Texto alternativo de la imagen.
 * @param {Object} props.t - Objeto de traducciones.
 * @param {string} props.t.prev - Texto del botón anterior.
 * @param {string} props.t.next - Texto del botón siguiente.
 * @param {string} props.t.goTo - Texto de navegación hacia un banner.
 * @returns {JSX.Element} Carrusel de banners.
 *
 * @precondition El arreglo banners debe contener al menos un elemento.
 */
export default function HeroCarousel({ banners, t }) {

  // Almacena el índice del banner que se encuentra visible.
  const [index, setIndex] = useState(0);

  // Controla si la reproducción automática está pausada.
  const [paused, setPaused] = useState(false);

  // VISTA PREVIA TEMPORAL: elimina esta detección y su uso al retirar los grises.
  // La propiedad previewColor distingue los datos temporales del Home. En la prueba, el fondo se mantiene en el color elegido hasta que se usa un control.
  const isPreview = banners[0]?.previewColor !== undefined;

  /**
   * Cambia el banner activo mediante su índice.
   *
   * Utiliza el operador módulo para permitir una navegación
   * circular entre el primer y el último banner.
   *
   * @param {number} i - Índice del banner al que se desea navegar.
   */
  // El índice recibido puede corresponder a un extremo fuera de la lista. El cálculo circular lo convierte en la posición del otro extremo.
  const go = (i) => setIndex((i + banners.length) % banners.length);

  /**
   * Gestiona la reproducción automática del carrusel.
   *
   * El intervalo no se inicia cuando el carrusel está pausado
   * o cuando el usuario tiene activada la preferencia de
   * movimiento reducido en su dispositivo.
   */
  useEffect(() => {
    if (
      isPreview ||
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    // Avanza automáticamente al siguiente banner.
    const id = setInterval(
      () => setIndex((i) => (i + 1) % banners.length),
      INTERVAL
    );

    // Limpia el intervalo al desmontar el componente
    // o cuando cambian las dependencias del efecto.
    return () => clearInterval(id);

  }, [isPreview, paused, banners.length]);

  // Estilos compartidos por los botones de navegación.
  // Incluyen posicionamiento, transparencia y diseño responsivo.
  const arrow =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70 md:h-[52px] md:w-[52px]";

  return (
    <section
      aria-roledescription="carousel"
      className="relative mx-auto mt-4 w-full max-w-[1440px] px-3 md:mt-9 md:px-[30px]"

      // Pausa la reproducción cuando el cursor entra al carrusel.
      onMouseEnter={() => setPaused(true)}

      // Reanuda la reproducción cuando el cursor sale del carrusel.
      onMouseLeave={() => setPaused(false)}
    >

      {/* Contenedor principal de las imágenes.
          Adapta su relación de aspecto al tamaño de la pantalla. */}
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-hero)] bg-[#F26B1D] transition-colors duration-700 motion-reduce:transition-none md:aspect-[2.13/1]"
        // VISTA PREVIA TEMPORAL: las flechas cambian el fondo del contenedor.
        // Al retirar previewBanners, elimina style y la condición isPreview del listado.
        style={isPreview ? { backgroundColor: banners[index]?.previewColor ?? "#999999" } : undefined}
      >

        {/* Recorre las imágenes cuando hay banners reales. */}
        {!isPreview && banners.map((b, i) => (
          <img
            key={b.id}
            src={b.image}
            alt={b.alt}

            // Oculta los banners inactivos de las tecnologías de asistencia.
            aria-hidden={i !== index}

            // Prioriza la carga de la primera imagen.
            // Las demás utilizan carga diferida.
            loading={i === 0 ? "eager" : "lazy"}

            // Aplica una transición de opacidad para cambiar de banner.
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Botón de navegación hacia el banner anterior. */}
        <button
          className={`${arrow} left-2 md:left-4`}
          onClick={() => go(index - 1)}
          aria-label={t.prev}
        >
          <ChevronLeft />
        </button>

        {/* Botón de navegación hacia el siguiente banner. */}
        <button
          className={`${arrow} right-2 md:right-4`}
          onClick={() => go(index + 1)}
          aria-label={t.next}
        >
          <ChevronRight />
        </button>
      </div>

      {/* La zona táctil de 44 px conserva el indicador visual delgado. */}
      <div className="mt-1 flex flex-wrap justify-center gap-1" role="tablist">

        {/* Genera un indicador por cada banner disponible. */}
        {banners.map((b, i) => (
          <button
            key={b.id}
            role="tab"

            // Identifica el indicador correspondiente al banner activo.
            aria-selected={i === index}

            // Proporciona una descripción accesible del botón.
            aria-label={`${t.goTo} ${i + 1}`}

            // Permite navegar directamente al banner seleccionado.
            onClick={() => go(i)}

            className="grid min-h-11 min-w-11 place-items-center rounded-md"
          >
            <span aria-hidden="true" className={`h-[7px] rounded-full motion-safe:transition-all ${i === index ? "w-10 bg-brand-purple" : "w-5 bg-[#C4C4C4]"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}