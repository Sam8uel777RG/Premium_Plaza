import ServicesHero from "./components/services-hero";
import FeaturedServiceList from "./components/featured-service-list";
import ServiceGrid from "./components/service-grid";

/** Compone la portada, los tres destacados y el catálogo complementario de Servicios. */
export default function ServicesView({ data, t }) {
  return (
    <>
      <ServicesHero image={data.image} t={t} />
      <section id="bienestar" className="mx-auto max-w-[1400px] scroll-mt-28 px-4 pt-7 md:px-8 md:pt-10">
        <h2 className="flex items-center gap-3 text-center text-base font-extrabold uppercase text-ink before:h-px before:min-w-3 before:flex-1 before:bg-accent after:h-px after:min-w-3 after:flex-1 after:bg-accent sm:text-xl md:gap-5 lg:text-2xl">
          {t.featured}
        </h2>
        <FeaturedServiceList services={data.featured} t={t} />
      </section>
      <section className="mx-auto max-w-[1264px] px-4 pb-12 pt-10 md:px-8 md:pb-20 md:pt-14">
        <h2 className="mb-5 text-center text-lg font-semibold text-ink md:mb-8 md:text-2xl">
          {t.more[0]} <strong>{t.more[1]}</strong> {t.more[2]}
        </h2>
        <ServiceGrid services={data.additional} t={t} />
      </section>
    </>
  );
}
