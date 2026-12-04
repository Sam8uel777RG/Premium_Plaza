import { Baby, Building2, Check, GraduationCap, Presentation, ShoppingBag, Trophy, Umbrella, Users, Utensils } from "lucide-react";
import ProjectGallery from "./project-gallery";
import styles from "../master-plan.module.css";

const icons = {
  family: Users, baby: Baby, sport: Trophy, presentation: Presentation, shopping: ShoppingBag,
  terrace: Umbrella, dining: Utensils, hotel: Building2, education: GraduationCap,
};

/** El nodo representa el estado. La tarjeta conserva el estado como texto para lectores de pantalla. */
export default function TimelineItem({ project, side, t }) {
  const Icon = icons[project.icon] ?? Building2;
  const available = project.status === "available";

  return (
    <li className={styles.item} data-side={side} data-status={project.status} data-project>
      <span aria-hidden="true" data-node className={styles.node}>{available && <Check size={16} strokeWidth={3} />}</span>
      <article className={`${styles.card} overflow-hidden rounded-2xl border border-[#b5bfc2] bg-white`}>
        <ProjectGallery photo={project} sizes="(min-width: 768px) 42vw, 84vw" className="w-full bg-[#3c5364]" />
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${available ? "bg-[#dce8e2] text-[#234e43]" : "bg-[#f3ead4] text-[#624d25]"}`}>
              {t.status[project.status]}
            </span>
            <Icon size={21} aria-hidden className="text-brand-blue" />
          </div>
          <h3 className={`${styles.heading} mt-3 text-2xl font-semibold uppercase leading-tight text-[#293e4d] sm:text-3xl`}>{project.title}</h3>
          <p className="mt-2 text-sm font-bold text-brand-blue md:text-base">{project.highlight}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475660]">{project.description}</p>
        </div>
      </article>
    </li>
  );
}
