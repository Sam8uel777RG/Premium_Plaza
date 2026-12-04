import Image from "next/image";
import { ArrowRight, Baby, HeartPulse, MapPin, Presentation } from "lucide-react";
import { MALL_MAP_URL } from "@/constants/Site";

const styles = {
  auditorio: { Icon: Presentation, color: "border-[#A475BA] bg-[#E8D8F0]" },
  aph: { Icon: HeartPulse, color: "border-[#6D9BAA] bg-[#E5EDF1]" },
  nido: { Icon: Baby, color: "border-[#E5A34B] bg-[#FFE9D1]" },
};

/** Destaca los tres servicios principales con sus colores y acceso al directorio de ubicaciones. */
export default function FeaturedService({ service, t }) {
  const { Icon, color } = styles[service.id];

  return (
    <article className={`grid h-full overflow-hidden rounded-[18px] border text-ink sm:grid-cols-2 ${color}`}>
      <div className="relative aspect-[2/1] overflow-hidden bg-inherit sm:h-full sm:rounded-r-[18px]">
        {service.image && <Image src={service.image} alt="" fill sizes="(min-width: 640px) 49vw, 94vw" className="object-cover motion-safe:[clip-path:inset(0_var(--service-photo-hidden,0%)_0_0)]" />}
        {service.imagePreview && <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-1 text-xs text-white">{t.imagePreview}</span>}
      </div>
      <div className="flex items-center gap-3 px-4 py-5 md:gap-4 md:px-6 lg:px-8">
        <Icon size={40} strokeWidth={1.4} aria-hidden className="shrink-0 max-md:size-8" />
        <div className="min-w-0">
          <p className="text-xs font-semibold text-brand-blue md:text-sm lg:text-base">{service.kicker}</p>
          <h3 className="mt-1 text-lg font-extrabold leading-tight md:text-xl lg:text-2xl">{service.title}</h3>
          <p className="mt-2 text-sm leading-snug lg:text-base">{service.description}</p>
          <a href={MALL_MAP_URL}
            className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-lg bg-brand-blue px-3 py-1.5 text-sm font-bold text-white hover:bg-[#003a5a] md:px-4">
            <MapPin size={16} aria-hidden /> {t.location} <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
