import "@fontsource-variable/oswald";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localePath } from "@/utils/Locale";
import MasterPlanHero from "./components/master-plan-hero";
import ProjectGallery from "./components/project-gallery";
import Timeline from "./components/timeline";
import styles from "./master-plan.module.css";

/** Une la portada, las etapas disponibles y el cierre institucional de Plan Maestro. */
export default function MasterPlanView({ data, locale, t }) {
  return (
    <>
      <MasterPlanHero photo={data.hero} t={t} showTimeline={data.stages.length > 0} />
      {data.stages.length > 0 && <Timeline stages={data.stages} t={t} />}
      <section className="bg-[#f5f3ec] px-4 pb-14 md:px-8 md:pb-20">
        <div className="relative isolate mx-auto max-w-[1120px] overflow-hidden rounded-[24px] bg-[#344c5b] px-6 py-12 text-white sm:px-12 md:py-16">
          <div className="absolute inset-y-0 right-0 -z-20 w-full opacity-70 md:w-2/3">
            <ProjectGallery photo={data.closing} className="h-full w-full" sizes="(min-width: 768px) 66vw, 100vw" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#304654] via-[#304654]/90 to-[#304654]/40" />
          <h2 className={`${styles.heading} text-4xl font-semibold uppercase text-[#f4dfb0] sm:text-5xl`}>{t.closingTitle}</h2>
          <p className="mt-3 text-base leading-relaxed sm:text-lg">{t.closingText}</p>
          <Link href={localePath(locale)} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f4dfb0] px-5 text-sm font-bold text-[#253746] hover:bg-white">
            {t.discover} <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
