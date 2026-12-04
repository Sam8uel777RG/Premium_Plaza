import { getBrandsData } from "@/services/brands";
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

  // La ficha usa los datos del directorio. Si ese servicio falla, el Home
  // sigue mostrando las tarjetas y puede abrir el detalle básico.
  const [data, directory] = await Promise.all([
    getHomeData(),
    getBrandsData().catch(() => null),
  ]);
  return <HomeView data={data} brandDetails={directory?.brands ?? []} t={getDictionary(locale)} locale={locale} />;
}