"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react";
import { PROJECTS_MEDIA } from "@/data/media";
import { VideoObjectSlider } from "@/components/gallery/VideoObjectSlider";
import { SectionReveal } from "@/components/ui/SectionReveal";
import styles from "./VideosSection.module.css";

const spring = {
  type: "spring" as const,
  damping: 30,
  stiffness: 210,
  mass: 0.85,
};

export function VideosSection() {
  const [expanded, setExpanded] = useState(false);

  const projects = useMemo(
    () => PROJECTS_MEDIA.filter((p) => p.videos.length > 0),
    [],
  );
  const totalVideos = projects.reduce((n, p) => n + p.videos.length, 0);
  const hasSeveral = totalVideos > 1;

  return (
    <section id="videos" className={styles.section}>
      <div className={styles.shell}>
        <SectionReveal>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Видео</p>
            <h2 className={styles.heading}>С объекта: ход работ</h2>
          </div>
        </SectionReveal>
      </div>

      <div className={styles.expandRegion}>
        <motion.div
          className={styles.expandMotion}
          initial={false}
          animate={{
            maxHeight: hasSeveral && !expanded ? 760 : 12000,
          }}
          transition={spring}
          style={{ overflow: hasSeveral ? "hidden" : "visible" }}
        >
          <div
            className={`${styles.objectsStack} ${!expanded ? styles.objectsStackPeek : ""}`}
          >
            {projects.map((project) => (
              <div key={project.id} className={styles.objectBlock}>
                <div className={styles.shell}>
                  <h3 className={styles.objectTitle}>
                    {project.plainHeading
                      ? project.title
                      : `Объект «${project.title}»`}
                  </h3>
                </div>
                <VideoObjectSlider
                  projectId={project.id}
                  projectTitle={project.title}
                  plainHeading={project.plainHeading}
                  videos={project.videos}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {hasSeveral && !expanded ? (
          <div className={styles.fadeEdge} aria-hidden />
        ) : null}

        {hasSeveral ? (
          <div className={styles.shell}>
            <div className={styles.ctaRow}>
              <button
                type="button"
                className={styles.toggle}
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                <span>{expanded ? "Свернуть" : "Показать ещё"}</span>
                <CaretDown
                  className={`${styles.caret} ${expanded ? styles.caretOpen : ""}`}
                  weight="bold"
                  aria-hidden
                />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
