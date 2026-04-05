"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import styles from "./GalleryObjectSlider.module.css";

const AUTOPLAY_DELAY_MS = 3000;
/** Below this count, `loop` + `slidesPerView: auto` misbehaves; use `rewind` + bounds instead. */
const LOOP_MIN_SLIDES = 5;

type Props = {
  projectId: string;
  title: string;
  plainHeading?: boolean;
  images: string[];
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

export function GalleryObjectSlider({
  projectId,
  title,
  plainHeading,
  images,
}: Props) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const n = images.length;
  const single = n <= 1;
  const useLoop = n >= LOOP_MIN_SLIDES;
  const useRewind = n > 1 && n < LOOP_MIN_SLIDES;
  const enableAutoplay =
    n > 1 && !prefersReducedMotion;

  const label = plainHeading
    ? `Фотографии: ${title}`
    : `Фотографии объекта «${title}»`;

  return (
    <div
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
        centeredSlidesBounds={useRewind}
        centerInsufficientSlides={useRewind}
        spaceBetween={12}
        loop={useLoop}
        loopAdditionalSlides={useLoop ? Math.min(4, n) : 0}
        loopAddBlankSlides={useLoop}
        rewind={useRewind}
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
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
      >
        {images.map((src, i) => (
          <SwiperSlide key={`${projectId}-${i}`}>
            <button
              type="button"
              className={styles.slideInner}
              onClick={() => setLightboxIndex(i)}
              aria-label={`Открыть фото ${i + 1} крупно`}
            >
              <Image
                src={encodeURI(src)}
                alt=""
                fill
                className={styles.image}
                sizes="(min-width: 1024px) min(56rem, 82vw), 82vw"
                priority={i === 0}
                aria-hidden
              />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {!single ? (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.nav}
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Предыдущее фото"
          >
            <CaretLeft className={styles.navIcon} weight="bold" aria-hidden />
          </button>
          <span className={styles.counter} aria-live="off">
            {activeIndex + 1} / {n}
          </span>
          <button
            type="button"
            className={styles.nav}
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Следующее фото"
          >
            <CaretRight className={styles.navIcon} weight="bold" aria-hidden />
          </button>
        </div>
      ) : null}

      {lightboxIndex !== null ? (
        <GalleryLightbox
          key={`${projectId}-${lightboxIndex}`}
          projectId={projectId}
          title={title}
          images={images}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      ) : null}
    </div>
  );
}
