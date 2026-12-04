import NewsView from "@/features/news/news-view";
import { getNewsData } from "@/services/news";
import { getDictionary } from "@/locales";

/** Conserva los datos del directorio en el servidor y entrega el idioma activo a la vista. */
// Resuelve los archivos de public en cada visita para reconocer los nuevos recursos del admin.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { newsPage } = getDictionary(locale);
  return { title: newsPage.heroTitle.join(" "), description: newsPage.heroSub };
}

export default async function NewsPage({ params }) {
  const { locale } = await params;
  return <NewsView data={await getNewsData(locale)} locale={locale} t={getDictionary(locale).newsPage} />;
}
