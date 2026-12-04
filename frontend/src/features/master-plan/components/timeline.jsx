"use client";

import { useEffect, useRef } from "react";
import TimelineItem from "./timeline-item";
import styles from "../master-plan.module.css";

/** Dibuja la línea según el scroll real. El mismo cálculo revierte los estados al volver hacia arriba. */
export default function Timeline({ stages, t }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const items = Array.from(track.querySelectorAll("[data-project]"));
    const nodes = items.map((item) => item.querySelector("[data-node]"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      const top = track.getBoundingClientRect().top;
      const positions = nodes.map((node) => {
        const bounds = node.getBoundingClientRect();
        return bounds.top + bounds.height / 2 - top;
      });
      const first = positions[0];
      const length = positions.at(-1) - first;
      const cursor = window.innerHeight * 0.68 - top;
      const reduced = motion.matches;
      const progress = Math.min(1, Math.max(0, (cursor - first) / Math.max(length, 1)));

      track.style.setProperty("--plan-line-top", `${first}px`);
      track.style.setProperty("--plan-line-length", `${length}px`);
      track.style.setProperty("--plan-progress", reduced ? 1 : progress);
      items.forEach((item, index) => {
        const distance = cursor - positions[index];
        const reveal = Math.min(1, Math.max(0, (distance + 85) / 170));
        item.dataset.reached = String(reduced || distance >= 0);
        item.style.setProperty("--plan-reveal", reduced ? 1 : reveal);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [stages]);

  return (
    <section id="linea-de-tiempo" className="scroll-mt-28 bg-[#f5f3ec] px-4 pb-14 pt-7 md:px-8 md:pb-20 md:pt-10">
      <div ref={trackRef} className={`${styles.track} mx-auto max-w-[1120px]`}>
        {stages.map((stage) => (
          <section key={stage.id} aria-labelledby={`etapa-${stage.id}`} className={styles.stage}>
            <h2 id={`etapa-${stage.id}`} className={`${styles.heading} ${styles.stageTitle} text-xl font-semibold uppercase sm:text-3xl`}>
              {t.stage[stage.id]}
            </h2>
            <ol className={styles.projects}>
              {stage.projects.map((project, index) => (
                <TimelineItem key={project.id} project={project} side={index % 2 === 0 ? "left" : "right"} t={t} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}
