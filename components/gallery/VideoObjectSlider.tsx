"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import type { ProjectVideo } from "@/data/media";
import styles from "./VideoObjectSlider.module.css";

const AUTOPLAY_DELAY_MS = 3000;
const LOOP_MIN_SLIDES = 5;

type Props = {
  projectId: string;
  projectTitle: string;
  plainHeading?: boolean;
  videos: ProjectVideo[];
};

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function VideoObjectSlider({
  projectId,
  projectTitle,
  plainHeading,
  videos,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedVideo, setFailedVideo] = useState<Record<number, boolean>>({});
  const prefersReducedMotion = usePrefersReducedMotion();

  const n = videos.length;
  const single = n <= 1;
  /** No `loop` for video (duplicate `<video>` nodes). `rewind` + bounds when few slides. */
  const enableRewind = n > 1;
  const fewSlides = n > 1 && n < LOOP_MIN_SLIDES;
  const enableAutoplay = n > 1 && !prefersReducedMotion;

  const pauseAllVideos = useCallback(() => {
    rootRef.current?.querySelectorAll("video").forEach((el) => {
      el.pause();
    });
  }, []);

  const label = plainHeading
    ? `Видео: ${projectTitle}`
    : `Видео объекта «${projectTitle}»`;

  return (
    <div
      ref={rootRef}
      className={styles.root}
      role="region"
      aria-roledescription="карусель"
      aria-label={label}
    >
      <Swiper
        key={projectId}
        className={styles.swiper}
        modules={[Autoplay, Keyboard]}
        slidesPerView="auto"
        centeredSlides
        centeredSlidesBounds={fewSlides}
        centerInsufficientSlides={fewSlides}
        spaceBetween={12}
        loop={false}
        rewind={enableRewind}
        speed={prefersReducedMotion ? 0 : 550}
        autoplay={
          enableAutoplay
            ? {
                delay: AUTOPLAY_DELAY_MS,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        keyboard={{ enabled: true }}
        watchSlidesProgress
        onSwiper={(instance) => {
          swiperRef.current = instance;
        }}
        onSlideChange={(s) => {
          setActiveIndex(s.realIndex);
          pauseAllVideos();
        }}
      >
        {videos.map((v, i) => (
          <SwiperSlide key={`${projectId}-video-${i}`}>
            <div className={styles.slideCard}>
              <div className={styles.slideInner}>
                {failedVideo[i] ? (
                  <div className={styles.unsupported}>
                    <p className={styles.unsupportedText}>
                      Ошибка загрузки видео. Попробуйте обновить страницу или
                      открыть сайт с другого устройства.
                    </p>
                  </div>
                ) : (
                  <video
                    className={styles.video}
                    controls
                    playsInline
                    muted={Boolean(v.muted)}
                    preload={i === activeIndex ? "auto" : "none"}
                    title={v.title}
                    onPlay={() => swiperRef.current?.autoplay?.stop()}
                    onEnded={() => swiperRef.current?.autoplay?.start()}
                    onError={() =>
                      setFailedVideo((prev) => ({ ...prev, [i]: true }))
                    }
                    onVolumeChange={
                      v.muted
                        ? (e) => {
                            const el = e.currentTarget;
                            if (!el.muted || el.volume > 0) {
                              el.muted = true;
                              el.volume = 0;
                            }
                          }
                        : undefined
                    }
                  >
                    <source src={v.src} type="video/mp4" />
                  </video>
                )}
              </div>
              <p className={styles.slideCaption}>{v.title}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {!single ? (
        <div className={styles.controls}>
          <div className={styles.controlsRow}>
            <button
              type="button"
              className={styles.nav}
              onClick={() => {
                pauseAllVideos();
                swiperRef.current?.slidePrev();
              }}
              aria-label="Предыдущее видео"
            >
              <CaretLeft className={styles.navIcon} weight="bold" aria-hidden />
            </button>
            <span className={styles.counter} aria-live="off">
              {activeIndex + 1} / {n}
            </span>
            <button
              type="button"
              className={styles.nav}
              onClick={() => {
                pauseAllVideos();
                swiperRef.current?.slideNext();
              }}
              aria-label="Следующее видео"
            >
              <CaretRight
                className={styles.navIcon}
                weight="bold"
                aria-hidden
              />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
