import { X, Clock, MapPin, Building2, Shirt, Footprints, Tag, ArrowLeft } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { CATEGORY_STYLES, DEFAULT_CATEGORY_STYLE } from "@/constants/Site";

const OFFERING_ICONS = { "Ropa deportiva": Shirt, Calzado: Footprints };

/** Muestra los datos de la marca seleccionada y admite imágenes opcionales. */
export default function BrandModal({ brand, onClose, t }) {
  return (
    <Modal open={!!brand} onClose={onClose} label={brand?.name}>
      {brand && (
        <div className="relative grid gap-6 rounded-[28px] border border-slate-blue bg-white p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:p-6">
          <button onClick={onClose} aria-label={t.close}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#E4E4E4] hover:bg-[#d4d4d4]">
            <X />
          </button>

          {brand.image && <img src={brand.image} alt="" className="aspect-square w-full rounded-[18px] object-cover" />}

          <div className={`min-w-0 pr-8 ${brand.image ? "" : "sm:col-span-2"}`}>
            <div className="flex items-start gap-4">
              {brand.logo && (
                <img src={brand.logo} alt="" className="h-[84px] w-[84px] rounded-lg bg-black object-contain md:h-[122px] md:w-[132px]"
                  onError={(e) => (e.currentTarget.style.display = "none")} />
              )}
              <div>
                <h2 className="text-2xl font-bold uppercase md:text-4xl">{brand.name}</h2>
                <span className={`mt-1 inline-block rounded-full px-8 py-1 text-sm ${CATEGORY_STYLES[brand.category] ?? DEFAULT_CATEGORY_STYLE}`}>{brand.category}</span>
              </div>
            </div>

            <p className="mt-5 text-base leading-snug md:text-xl">{brand.description}</p>

            <div className="mt-5 grid gap-4 rounded-[18px] bg-[#EBC8FA] p-5 md:grid-cols-[1fr_auto_1fr] md:gap-6">
              <div>
                <h3 className="flex items-center gap-1.5 text-lg font-semibold text-brand-purple md:text-xl"><Clock size={22} aria-hidden /> {t.schedule}</h3>
                <p className="mt-3 text-sm font-medium md:pl-7">{t.opening}: {brand.hours.open}<br />{t.closing}: {brand.hours.close}</p>
              </div>
              <div className="hidden w-[2px] bg-brand-purple md:block" aria-hidden />
              <div>
                <h3 className="flex items-center gap-1.5 text-lg font-semibold text-brand-purple md:text-xl"><MapPin size={22} aria-hidden /> {t.locationTitle}</h3>
                <p className="mt-3 flex items-center gap-2 text-sm font-medium"><Building2 size={16} aria-hidden /> {brand.tower} - {t.floorWord} {brand.floor}</p>
                <p className="mt-2 flex items-center gap-2 text-sm font-medium"><MapPin size={16} aria-hidden /> {t.local}: {brand.local}</p>
              </div>
            </div>

            <h3 className="mt-5 text-sm font-semibold">{t.youWillFind}</h3>
            <ul className="mt-3 flex flex-wrap gap-3">
              {brand.offerings.map((o) => {
                const Icon = OFFERING_ICONS[o] ?? Tag;
                return (
                  <li key={o} className="inline-flex items-center gap-2 rounded-full bg-[#EBC8FA] px-4 py-1.5 text-sm text-brand-purple">
                    <Icon size={18} aria-hidden /> {o}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-auto md:pt-8">
              <button onClick={onClose} className="inline-flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#003a5a]">
                {t.back} <ArrowLeft size={18} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}