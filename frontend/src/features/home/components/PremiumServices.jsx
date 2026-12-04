import Link from "next/link";
import { localePath } from "@/utils/Locale";
import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";

const CARD_COUNT = 12;

/**
 * Muestra hasta 12 servicios por vuelta. Si la lista de ejemplo es más corta,
 * repite sus elementos en orden para completar las 12 posiciones.
 * @param {{services: Array<{id: string|number, title: string, description: string, image?: string|null}>, t: {title: string, kicker: string, sub: string}, locale: string}} props Datos y textos del Home.
 */
export default function PremiumServices({ services, t, locale }) {
  if (!services.length) return null;

  const cards = Array.from({ length: CARD_COUNT }, (_, index) => services[index % services.length]);

  return (
    <section className="bg-surface px-4 py-10 md:px-[45px]">
      <div className="mx-auto max-w-[1440px]">
        <SectionTitle title={t.title} kicker={t.kicker} sub={t.sub} />
        <div className="services-carousel mt-8" role="region" aria-label={t.title} tabIndex={0}>
          <div className="services-carousel-track">
            {/* La segunda serie es visual. Al llegar a ella, la animación vuelve
                a una posición equivalente y la numeración empieza de nuevo.
                El índice se usa para sincronizar los efectos de borde en escritorio. */}
            {[false, true].map((isCopy) => (
              <ol key={String(isCopy)} className="services-carousel-series" aria-hidden={isCopy || undefined}>
                {cards.map((service, index) => (
                  <li
                    key={`${service.id}-${index}`}
                    style={{ "--service-slot": index + (isCopy ? CARD_COUNT : 0) }}
                    className="services-carousel-card relative w-[var(--services-card-width)] shrink-0"
                  >
                    {/* El enlace interior conserva la elevación al pasar el cursor.
                        Las copias siguen respondiendo al clic y quedan fuera del recorrido por Tab. */}
                    <Link
                      href={localePath(locale, "servicios")}
                      tabIndex={isCopy || index >= services.length ? -1 : undefined}
                      className="relative block h-full rounded-[24px] border border-slate-blue bg-white p-5 transition-[translate,box-shadow] duration-300 ease-out hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-blue motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
                    >
                      <div className="relative aspect-[1.95/1] overflow-hidden rounded-[18px] bg-surface">
                        {service.image && (
                          <Image
                            src={service.image}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 384px, 336px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <span aria-hidden="true" className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-[#cdd8dd] text-base font-extrabold text-brand-blue">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 text-xl font-extrabold leading-tight tracking-tight text-ink md:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#54616a]">{service.description}</p>
                    </Link>
                  </li>
                ))}
              </ol>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
