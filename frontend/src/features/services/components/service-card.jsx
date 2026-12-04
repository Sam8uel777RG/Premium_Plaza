import Image from "next/image";

/** Presenta la foto, el nombre y la descripción breve de un servicio complementario. */
export default function ServiceCard({ service, t }) {
  return (
    <article className="h-full overflow-hidden rounded-xl border border-slate-blue/75 bg-white text-center">
      <div className="relative aspect-[1.65/1] overflow-hidden bg-surface">
        {service.image && <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 360px) 47vw, 94vw" className="object-cover" />}
        {service.imagePreview && <span className="absolute bottom-1.5 left-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[10px] text-white">{t.imagePreview}</span>}
      </div>
      <div className="px-2.5 pb-4 pt-3 md:px-4 md:pb-5">
        <h3 className="text-xs font-extrabold uppercase leading-tight text-brand-blue md:text-sm lg:text-base">{service.title}</h3>
        <p className="mt-1.5 text-xs leading-snug text-ink md:text-sm">{service.description}</p>
      </div>
    </article>
  );
}
