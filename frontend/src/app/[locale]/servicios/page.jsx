import ServicesView from "@/features/services/services-view";
import { getDictionary } from "@/locales";
import { getServicesData } from "@/services/services";

// Resuelve las fotos cargadas desde el panel al visitar la sección.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { services, servicesPage } = getDictionary(locale);
  return { title: `${services.title} | Premium Plaza`, description: servicesPage.heroSub };
}

/** Carga el catálogo de Servicios y delega su composición a la vista de la sección. */
export default async function ServicesPage({ params }) {
  const { locale } = await params;
  return <ServicesView data={getServicesData(locale)} t={getDictionary(locale).servicesPage} />;
}
