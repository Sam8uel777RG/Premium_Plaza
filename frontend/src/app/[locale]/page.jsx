import { getDictionary } from "@/locales";
import { getHomeData } from "@/services/HomeServices";
import HomeView from "@/features/home/home-view";

/** Resuelve el idioma de la URL y entrega los datos y textos del Home a su vista. */
/**
 * @param {{params: Promise<{locale: string}>}} props Parámetros de la portada localizada de Next.js.
 * El idioma determina los textos de interfaz. Los datos del Home se solicitan al mismo servicio que usa el layout.
 */
export default async function Page({ params }) {
  const { locale } = await params;

  const data = await getHomeData();
  return <HomeView data={data} t={getDictionary(locale)} locale={locale} />;
}