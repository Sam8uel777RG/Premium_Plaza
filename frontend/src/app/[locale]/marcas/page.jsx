import { getDictionary } from "@/locales";
import { getBrandsData } from "@/services/brands";
import BrandsView from "@/features/brands/brands-view";

/**
 * El directorio usa su propia ruta. Lee la búsqueda y la marca elegida
 * desde la URL para conservar los enlaces procedentes del Home.
 */
export default async function BrandsPage({ params, searchParams }) {
  const { locale } = await params;
  const { q, marca, desde } = await searchParams;
  const t = getDictionary(locale);
  return (
    <BrandsView
      data={await getBrandsData()}
      t={t.brandsPage}
      tBrands={t.brands}
      locale={locale}
      fromHome={desde === "home" && typeof marca === "string"}
      initialQuery={typeof q === "string" ? q : ""}
      initialBrandId={typeof marca === "string" ? marca : ""}
    />
  );
}
