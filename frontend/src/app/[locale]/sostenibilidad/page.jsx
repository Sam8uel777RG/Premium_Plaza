import SustainabilityView from "@/features/sustainability/sustainability-view";
import { getDictionary } from "@/locales";
import { getNewsData } from "@/services/news";

// Resuelve los archivos de public en cada visita para reconocer los nuevos recursos del admin.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { sustainabilityPage } = getDictionary(locale);
  return {
    title: sustainabilityPage.heroTitle.join(" "),
    description: sustainabilityPage.heroSub,
  };
}

/** La ruta usa el mismo catálogo que Noticias y solicita solo su categoría temática. */
export default async function SustainabilityPage({ params }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const data = await getNewsData(locale, "sostenibilidad");

  return <SustainabilityView data={data} locale={locale} dictionary={dictionary} />;
}
