"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react";
import { PROJECTS_MEDIA } from "@/data/media";
import { GalleryObjectSlider } from "@/components/gallery/GalleryObjectSlider";
import { SectionReveal } from "@/components/ui/SectionReveal";
import styles from "./GallerySection.module.css";

const spring = {
  type: "spring" as const,
  damping: 30,
  stiffness: 210,
  mass: 0.85,
};

export function GallerySection() {
  const [expanded, setExpanded] = useState(false);

  const projects = useMemo(
    () => PROJECTS_MEDIA.filter((p) => p.images.length > 0),
    [],
  );

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.shell}>
        <SectionReveal>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Галерея</p>
            <h2 className={styles.heading}>
              Реальные площадки: от коробки до чистовой отделки
            </h2>
          </div>
        </SectionReveal>
      </div>

      <div className={styles.expandRegion}>
        <motion.div
          className={styles.expandMotion}
          initial={false}
          animate={{
            maxHeight: expanded ? 12000 : 560,
          }}
          transition={spring}
          style={{ overflow: "hidden" }}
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
                <GalleryObjectSlider
                  projectId={project.id}
                  title={project.title}
                  plainHeading={project.plainHeading}
                  images={project.images}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {!expanded ? <div className={styles.fadeEdge} aria-hidden /> : null}

        <div className={styles.shell}>
          <div className={styles.ctaRow}>
            <button
              type="button"
              className={styles.toggle}
              onClick={() => setExpanded((v) => !v)}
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
      </div>
    </section>
  );
}
