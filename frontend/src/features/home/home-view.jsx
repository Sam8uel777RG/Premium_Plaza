import HeroCarousel from "./components/hero-carousel";
import FeaturedBrands from "./components/featured-brands";
import PremiumServices from "./components/PremiumServices";
import FeaturedEvents from "./components/featured-events";
import LocationSection from "./components/location-section";
import PromoPopup from "./components/promotional-popup";

/** Compone las secciones del Home con los datos, textos e idioma que recibe de la ruta. */
/**
 * @param {{data: object, brandDetails: object[], t: object, locale: string}} props Datos de HomeServices, diccionario de interfaz e idioma de los enlaces.
 * La vista fija el orden de las secciones. Usa los banners de prueba solo cuando el servicio devuelve una lista vacía.
 */
export default function HomeView({ data, brandDetails, t, locale }) {
  return (
    <>
      {/* El carrusel se monta solo cuando hay banners disponibles. */}
      {data.banners.length > 0 && <HeroCarousel banners={data.banners} t={t.carousel} />}
      <FeaturedBrands brands={data.featuredBrands} brandDetails={brandDetails} t={t.brands} detailCopy={t.brandsPage} locale={locale} />
      <PremiumServices services={data.services} t={t.services} locale={locale} />
      <FeaturedEvents events={data.featuredEvents} t={t.events} locale={locale} />
      <LocationSection location={data.location} t={t.location} />
      <PromoPopup popup={data.popup} t={t.popup} />
    </>
  );
}