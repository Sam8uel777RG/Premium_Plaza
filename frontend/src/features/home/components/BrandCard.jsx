import Link from "next/link";
import { Building2, MapPin, Store } from "lucide-react";
import { CATEGORY_STYLES, DEFAULT_CATEGORY_STYLE } from "@/constants/Site";
import { localePath } from "@/utils/Locale";

/** Presenta la marca, su categoría y ubicación. Los enlaces de detalle y mapa transmiten el slug cuando está disponible, porque los ID locales del Home y el directorio pueden diferir. */
/**
 * @param {object} props
 * @param {{id: string|number, slug?: string, name: string, category: string, tower: string, floor: string|number, image?: string|null}} props.brand Datos de una marca.
 * @param {string} props.label Texto del enlace de ubicación.
 * @param {string} props.locale Idioma de la URL de destino.
 * @param {Function} [props.onSelect] Abre el detalle dentro del directorio.
 * @param {string} [props.floorLabel] Etiqueta localizada del piso.
 * @param {string} [props.localLabel] Etiqueta localizada del local.
 * @param {string} [props.className] Ancho dispuesto por la vista que monta la tarjeta.
 * Si falta la imagen se conserva el área visual, el nombre, la categoría y el acceso al directorio.
 */
export default function BrandCard({ brand, label, locale, className = "w-[220px] md:w-auto", onSelect, floorLabel = "piso", localLabel }) {
  // La tarjeta abre el detalle y desde=home indica adónde volver al cerrarlo. El enlace de ubicación abre el mapa.
  const brandKey = encodeURIComponent(brand.slug ?? brand.id);
  const detailAction = "absolute inset-0 z-10 cursor-pointer rounded-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue";
  const actionStyle = "relative z-20 mt-auto inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-md bg-brand-blue px-1.5 py-1.5 text-sm font-semibold text-white hover:bg-[#003a5a]";
  // Piso y local comparten la misma tipografía en todos los tamaños.
  const locationText = "text-xs font-medium text-black md:text-sm";
  const actionContent = <><MapPin size={18} className="shrink-0" aria-hidden="true" /><span>{label}</span></>;
  return (
    <article className={`relative flex shrink-0 flex-col overflow-hidden rounded-card border border-[#E3E3E3] bg-white ${className}`}>
      {/* La capa clicable y el enlace de ubicación son hermanos, sin controles anidados. */}
      {onSelect ? (
        <button type="button" aria-label={brand.name} aria-haspopup="dialog" className={detailAction} onClick={() => onSelect(brand)} />
      ) : (
        <Link prefetch={false} href={localePath(locale, `marcas?marca=${brandKey}&desde=home`)} aria-label={brand.name} className={detailAction} />
      )}
      <div className="grid aspect-[1.36/1] place-items-center overflow-hidden bg-[#D9D9D9]">
        {brand.image ? <img src={brand.image} alt="" loading="lazy" className="h-full w-full object-cover" /> : onSelect && <Store size={38} className="text-slate-500" aria-hidden />}
      </div>
      <div className="flex flex-1 flex-col items-center gap-2 px-3 pb-4 pt-3 text-center">
        <h3 className="text-sm font-semibold uppercase text-black md:text-base">{brand.name}</h3>
        <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold md:text-sm ${CATEGORY_STYLES[brand.category] ?? DEFAULT_CATEGORY_STYLE}`}>
          {brand.category}
        </span>
        <p className={`flex items-center gap-1.5 ${locationText}`}>
          <MapPin size={16} aria-hidden /> {brand.tower} · {floorLabel} {brand.floor}
        </p>
        {/* El edificio identifica el local. El texto sigue siendo su etiqueta accesible. */}
        {localLabel && brand.local && (
          <p className={`flex items-center gap-1.5 ${locationText}`}>
            <Building2 size={16} className="shrink-0" aria-hidden="true" />
            {localLabel} {brand.local}
          </p>
        )}
        <Link prefetch={false} href={localePath(locale, `mapa?marca=${brandKey}`)} className={actionStyle}>
          {actionContent}
        </Link>
      </div>
    </article>
  );
}