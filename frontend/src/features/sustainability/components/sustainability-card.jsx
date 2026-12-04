import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { dateBadge } from "@/utils/dates";

/** Define la imagen, el resumen y el acceso al detalle de cada artículo de Sostenibilidad. */
export default function SustainabilityCard({ article, recent, locale, t, onRead }) {
  const date = dateBadge({ startDate: article.date, endDate: article.date }, locale);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-[#E3E3E3] bg-white transition-shadow hover:shadow-card focus-within:shadow-card motion-safe:transition-[scale,box-shadow] motion-safe:duration-200 motion-safe:hover:scale-[1.03]">
      <div className="relative aspect-[2.65/1] bg-brand-purple">
        {article.image && <Image src={article.image} alt="" fill sizes="(min-width: 640px) 48vw, 95vw" className="object-cover" />}
        {recent && <span className="absolute left-3 top-3 rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-white">{t.recent}</span>}
        <time dateTime={article.date} className="absolute right-3 top-3 rounded-xl bg-brand-blue px-3 py-2 text-center text-sm font-bold leading-none text-white">
          {date.top}<span className="block">{date.bottom}</span>
        </time>
        {article.imagePreview && <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-1 text-xs text-white">{t.imagePreview}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4 md:px-6">
        <h2 className="text-center text-base font-extrabold uppercase leading-tight text-brand-blue md:text-lg">{article.title}</h2>
        <p className="mb-4 mt-2 text-sm leading-snug">{article.summary}</p>
        <button type="button" onClick={() => onRead(article)} aria-label={`${t.read}: ${article.title}`}
          className="mx-auto mt-auto inline-flex min-h-10 items-center justify-center gap-3 rounded-lg bg-brand-blue px-7 text-sm font-semibold text-white hover:bg-[#003a5a]">
          {t.read}<ArrowRight size={17} aria-hidden />
        </button>
      </div>
    </article>
  );
}
