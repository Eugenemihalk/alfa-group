"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import { Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import styles from "./GalleryLightbox.module.css";

const LOOP_MIN_SLIDES = 5;

type Props = {
  startIndex: number;
  projectId: string;
  title: string;
  images: string[];
  onClose: () => void;
};

export function GalleryLightbox({
  startIndex,
  projectId,
  title,
  images,
  onClose,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(startIndex);
  const [mounted, setMounted] = useState(false);

  const n = images.length;
  const single = n <= 1;
  const useLoop = n >= LOOP_MIN_SLIDES;
  const useRewind = n > 1 && n < LOOP_MIN_SLIDES;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  if (!mounted || n === 0) return null;

  const label = `Просмотр фото: ${title}`;

  return createPortal(
    <div className={styles.root} role="dialog" aria-modal="true" aria-label={label}>
      <button
        type="button"
        className={styles.scrim}
        aria-label="Закрыть просмотр"
        onClick={onClose}
      />
      <div className={styles.sheet}>
        <div className={styles.topBar}>
          <p className={styles.title}>{title}</p>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Закрыть просмотр"
          >
            <X className={styles.closeIcon} weight="bold" aria-hidden />
          </button>
        </div>

        <div className={styles.swiperWrap}>
          <Swiper
            className={styles.swiper}
            modules={[Keyboard]}
            slidesPerView={1}
            spaceBetween={0}
            loop={useLoop}
            loopAdditionalSlides={useLoop ? Math.min(4, n) : 0}
            loopAddBlankSlides={useLoop}
            rewind={useRewind}
            speed={400}
            keyboard={{ enabled: true }}
            initialSlide={startIndex}
            onSwiper={(instance) => {
              swiperRef.current = instance;
            }}
            onSlideChange={(s) => setActiveIndex(s.realIndex)}
          >
            {images.map((src, i) => (
              <SwiperSlide key={`${projectId}-lb-${i}`}>
                <div className={styles.slideFrame}>
                  <Image
                    src={encodeURI(src)}
                    alt={`${title}, фото ${i + 1} из ${n}`}
                    fill
                    className={styles.image}
                    sizes="100vw"
                    priority={i === startIndex}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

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
            <span className={styles.counter} aria-live="polite">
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
      </div>
    </div>,
    document.body,
  );
}
