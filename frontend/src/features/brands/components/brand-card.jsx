import { MapPin, Building2 } from "lucide-react";
import { CATEGORY_STYLES, DEFAULT_CATEGORY_STYLE } from "@/constants/site";

export default function BrandCard({ brand, t, onSelect }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-[#E3E3E3] bg-white transition hover:shadow-card-hover">
      <div className="aspect-[1.33/1] overflow-hidden bg-[#D9D9D9]">
        <img src={brand.image} alt={brand.name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col items-center gap-2 px-3 pb-4 pt-3 text-center">
        <h3 className="text-base font-semibold uppercase md:text-lg">{brand.name}</h3>
        <span className={`rounded-full px-5 py-0.5 text-sm font-semibold md:text-base ${CATEGORY_STYLES[brand.category] ?? DEFAULT_CATEGORY_STYLE}`}>
          {brand.category}
        </span>
        <div className="space-y-1 text-sm font-medium">
          <p className="flex items-center gap-1.5"><MapPin size={15} aria-hidden /> {brand.tower} - {t.floorWord} {brand.floor}</p>
          <p className="flex items-center gap-1.5"><Building2 size={15} aria-hidden /> {t.local}: {brand.local}</p>
        </div>
        <button onClick={() => onSelect(brand)}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-blue py-2 text-sm font-semibold text-white hover:bg-[#003a5a]">
          <MapPin size={15} fill="currentColor" aria-hidden /> {t.viewLocation}
        </button>
      </div>
    </article>
  );
}