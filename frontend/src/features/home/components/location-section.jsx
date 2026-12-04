import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

/** Muestra la dirección y horarios, un enlace de indicaciones y el mapa de carga diferida. */
/**
 * @param {{location: {address: string[], schedule: string[], mapLink: string, mapEmbed: string}, t: object}} props Datos de visita y textos de la sección.
 * La URL mapLink abre las indicaciones. mapEmbed se carga en el iframe cuando se aproxima al área visible.
 */
export default function LocationSection({ location, t }) {
  return (
    <section className="bg-slate-blue px-4 py-8 md:px-8 lg:px-[45px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase text-ink">{t.kicker}</p>
          <h2 className="mt-2 text-4xl font-bold leading-tight text-ink md:text-[40px]">
            {t.title[0]}<br />{t.title[1]}
          </h2>
          <address className="mt-3 max-w-[420px] text-base not-italic text-white md:text-lg">
            {location.address[0]}, {location.address[1]}
          </address>
          <h3 className="mt-4 text-base font-bold text-ink">{t.hours}</h3>
          <ul className="mt-1 text-base text-white md:text-lg">
            {location.schedule.map((s) => <li key={s}>{s}</li>)}
          </ul>
          {/* La ampliación del botón respeta la preferencia de movimiento reducido. */}
          <Button href={location.mapLink} target="_blank" rel="noopener noreferrer" variant="dark" className="motion-safe:transition-[scale,color,background-color] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-105 mt-5 rounded-full px-6 py-3 text-sm">
            {t.cta} <ArrowRight size={18} aria-hidden />
          </Button>
        </div>
        {/* El ancho se limita a su columna cuando la altura mínima supera la proporción del mapa. */}
        <div className="aspect-[1.55/1] min-h-52 w-full min-w-0 overflow-hidden rounded-card bg-white">
          <iframe src={location.mapEmbed} title="Mapa Premium Plaza" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
        </div>
      </div>
    </section>
  );
}