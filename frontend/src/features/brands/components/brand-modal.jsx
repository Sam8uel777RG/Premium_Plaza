import Link from "next/link";
import { ArrowLeft, Building2, Clock, Footprints, MapPin, Shirt, Store, Tag, X } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { CATEGORY_STYLES, DEFAULT_CATEGORY_STYLE } from "@/constants/Site";
import { localePath } from "@/utils/Locale";

const OFFERING_ICONS = { "Ropa deportiva": Shirt, Calzado: Footprints };
const action = "inline-flex min-h-10 items-center gap-2 rounded-md bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-[#003a5a]";

/**
 * Ficha de la marca seleccionada. La foto ocupa la izquierda en escritorio
 * y se apila en móvil. El mapa recibe el mismo identificador que la tarjeta.
 * @param {{brand: object|null, onClose: () => void, t: object, locale: string, fromHome?: boolean}} props Marca activa, cierre, textos e idioma.
 */
export default function BrandModal({ brand, onClose, t, locale, fromHome = false }) {
  if (!brand) return null;
  const key = encodeURIComponent(brand.slug ?? brand.id);
  const categoryStyle = CATEGORY_STYLES[brand.category] ?? DEFAULT_CATEGORY_STYLE;

  return (
    <Modal open onClose={onClose} label={brand.name} maxWidth="max-w-[880px]">
      <div className="relative grid gap-5 rounded-[22px] border border-slate-blue bg-white p-4 pt-12 shadow-2xl md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:p-5">
        <button type="button" onClick={onClose} aria-label={t.close}
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-[#e4e4e4] hover:bg-[#d4d4d4]">
          <X size={20} aria-hidden />
        </button>

        {/* Mantiene la columna visual cuando aún no se ha subido una foto. */}
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-surface md:aspect-auto md:min-h-[410px]">
          {brand.image ? <img src={brand.image} alt={brand.name} className="absolute inset-0 h-full w-full object-cover" /> : <Store size={54} className="text-slate-blue" aria-hidden />}
        </div>

        <div className="flex min-w-0 flex-col md:pr-6">
          <div className="flex items-center gap-3">
            {brand.logo && <img src={brand.logo} alt="" className="size-20 shrink-0 rounded-xl bg-ink object-contain" />}
            <div className="min-w-0">
              <h2 className="break-words text-3xl font-bold uppercase md:text-4xl">{brand.name}</h2>
              <span className={`mt-1 inline-block rounded-full px-5 py-1 text-sm ${categoryStyle}`}>{brand.category}</span>
            </div>
          </div>

          {brand.description && <p className="mt-4 text-[15px] leading-snug">{brand.description}</p>}

          <div className="mt-4 grid gap-4 rounded-xl bg-[#EBC8FA] p-4 min-[560px]:grid-cols-2">
            {brand.hours && (
              <div>
                <h3 className="flex items-center gap-1.5 font-semibold text-brand-purple"><Clock size={19} aria-hidden />{t.schedule}</h3>
                <p className="mt-2 text-sm">{t.opening}: {brand.hours.open}<br />{t.closing}: {brand.hours.close}</p>
              </div>
            )}
            <div className={brand.hours ? "min-[560px]:border-l min-[560px]:border-brand-purple/40 min-[560px]:pl-4" : ""}>
              <h3 className="flex items-center gap-1.5 font-semibold text-brand-purple"><MapPin size={19} aria-hidden />{t.locationTitle}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm"><Building2 size={16} className="shrink-0" aria-hidden />{brand.tower} · {t.floorWord} {brand.floor}</p>
              {brand.local && <p className="mt-1 flex items-center gap-1.5 text-sm"><MapPin size={16} aria-hidden />{t.local}: {brand.local}</p>}
            </div>
          </div>

          {!!brand.offerings?.length && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold">{t.youWillFind}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {brand.offerings.map((offering) => {
                  const Icon = OFFERING_ICONS[offering] ?? Tag;
                  return <li key={offering} className="inline-flex items-center gap-1.5 rounded-full bg-[#EBC8FA] px-3 py-1 text-xs text-brand-purple"><Icon size={16} aria-hidden />{offering}</li>;
                })}
              </ul>
            </div>
          )}

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <Link href={localePath(locale, `mapa?marca=${key}`)} className={action}><MapPin size={17} aria-hidden />{t.viewOnMap}</Link>
            <button type="button" onClick={onClose} className={action}>{fromHome ? t.backHome : t.back}<ArrowLeft size={17} aria-hidden /></button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
