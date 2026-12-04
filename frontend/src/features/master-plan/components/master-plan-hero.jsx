import { ArrowDown } from "lucide-react";
import ProjectGallery from "./project-gallery";
import styles from "../master-plan.module.css";

/** Presenta la transformación con el encuadre arquitectónico y el acceso a la línea de tiempo. */
export default function MasterPlanHero({ photo, t, showTimeline }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#243643] text-white">
      <div className="absolute inset-y-0 right-0 -z-20 w-full opacity-90 md:w-[72%]">
        <ProjectGallery photo={photo} priority sizes="(min-width: 1024px) 72vw, 100vw" className="h-full w-full" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#202f3c] via-[#202f3c]/85 to-[#202f3c]/25" />
      <div className="mx-auto flex min-h-[400px] max-w-[1440px] flex-col items-start justify-center px-6 pb-16 pt-12 md:min-h-[490px] md:px-12 lg:px-20">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f3e8cf] md:text-base">{t.kicker}</p>
        <h1 className={`${styles.heading} mt-3 text-[clamp(3.4rem,11vw,7.2rem)] font-semibold uppercase leading-none tracking-tight`}>
          {t.title[0]} <span className="text-[#f4dfb0]">{t.title[1]}</span>
        </h1>
        <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#f8f4e9] sm:text-lg md:text-xl">{t.intro}</p>
        <div aria-hidden="true" className={`${styles.brush} mt-3 h-2 w-32 bg-accent`} />
        {showTimeline && (
          <a href="#linea-de-tiempo" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f3e8cf]/60 px-4 text-sm font-semibold hover:bg-white/10">
            {t.explore} <ArrowDown size={17} aria-hidden />
          </a>
        )}
      </div>
      <div aria-hidden="true" className="absolute -bottom-8 -left-[10%] h-14 w-[120%] rounded-[50%] bg-[#f5f3ec]" />
    </section>
  );
}
