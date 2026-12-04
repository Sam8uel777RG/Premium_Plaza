import { getDictionary } from "@/locales";
import { getBrandsData } from "@/services/brands";
import { getHomeData } from "@/services/HomeServices";

/**
 * Muestra el mapa del centro comercial y, si el enlace incluye una marca,
 * presenta sus datos de torre, piso y local junto al mapa.
 */
export default async function MapPage({ params, searchParams }) {
  const [{ locale }, { marca }] = await Promise.all([params, searchParams]);
  const t = getDictionary(locale);
  const [{ location }, directory] = await Promise.all([
    getHomeData(),
    typeof marca === "string" ? getBrandsData() : null,
  ]);
  const brand = directory?.brands.find((item) => item.slug === marca || String(item.id) === marca);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-brand-purple md:text-5xl">{t.nav.mapa}</h1>
      {brand && (
        <div className="mt-5 rounded-card border border-slate-blue bg-surface p-4">
          <h2 className="text-xl font-bold text-brand-blue">{brand.name}</h2>
          <p className="mt-1">{brand.tower} · {t.brandsPage.floorWord} {brand.floor}{brand.local ? ` · ${t.brandsPage.local} ${brand.local}` : ""}</p>
        </div>
      )}
      <div className="mt-6 overflow-hidden rounded-card bg-surface">
        <iframe src={location.mapEmbed} title={t.nav.mapa} className="h-[clamp(18rem,60vh,34rem)] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}
