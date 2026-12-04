import SectionTitle from "@/components/ui/SectionTitle";
import { getDictionary } from "@/locales";
import { getHomeData } from "@/services/HomeServices";

/** Mantiene el título de la pestaña en el idioma de la sección. */
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return { title: `${getDictionary(locale).services.title} | Premium Plaza` };
}

/**
 * Lista los servicios originales que alimentan el carrusel del Home.
 * @param {{params: Promise<{locale: string}>}} props Parámetros de la página de servicios.
 */
export default async function ServicesPage({ params }) {
  const { locale } = await params;
  const { services } = await getHomeData();
  const { title, kicker, sub } = getDictionary(locale).services;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-10">
      <SectionTitle title={title} kicker={kicker} sub={sub} />
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <li key={service.id} className="rounded-card border border-slate-blue bg-white p-5">
            <h3 className="text-xl font-bold text-ink">{service.title}</h3>
            <p className="mt-2 leading-relaxed text-[#54616a]">{service.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
