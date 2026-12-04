import Image from "next/image";
import { X } from "lucide-react";
import Modal from "@/components/ui/Modal";

/** Mantiene la cabecera fija y limita el desplazamiento al cuerpo de la noticia. */
export default function ArticleModal({ article, t, onClose }) {
  return (
    <Modal open={Boolean(article)} onClose={onClose} label={article?.title} maxWidth="max-w-[560px]">
      {article && (
        <article className="relative flex max-h-[calc(100dvh-2rem)] min-h-0 flex-col overflow-hidden rounded-[20px] border border-brand-blue/60 bg-white p-3 shadow-xl sm:p-4">
          <button type="button" onClick={onClose} aria-label={t.close}
            className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-ink shadow-sm hover:bg-white">
            <X size={21} aria-hidden />
          </button>
          {article.image && (
            <div className="relative aspect-[2.65/1] max-h-[30dvh] shrink-0 overflow-hidden rounded-xl">
              <Image src={article.image} alt="" fill sizes="(min-width: 600px) 530px, 90vw" className="object-cover" />
              {article.imagePreview && <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-1 text-xs text-white">{t.imagePreview}</span>}
            </div>
          )}
          <h2 className={`mt-3 shrink-0 px-2 text-center text-lg font-extrabold uppercase leading-tight text-brand-blue sm:text-xl ${article.image ? "" : "pr-10"}`}>
            {article.title}
          </h2>
          {/* La altura del diálogo está limitada al viewport. Solo los párrafos pueden desplazarse. */}
          <div role="region" aria-label={t.articleText} tabIndex={0}
            className="mt-2 min-h-0 space-y-3 overflow-y-auto overscroll-contain px-2 pb-1 text-sm leading-snug text-[#333] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue sm:text-base">
            <p>{article.summary}</p>
            <p className="whitespace-pre-line">{article.body}</p>
          </div>
        </article>
      )}
    </Modal>
  );
}
