/**
 * Статические данные для медиа: галерея и видео по папкам в `/public/gallery/<id>/`, `/public/videos/<id>/`.
 */
/** Иллюстрации для блока «О нас» (услуги). */
export const SERVICE_IMAGES = {
  houses: "/services/house.jpeg",
  apartments: "/services/appartments.jpeg",
} as const;

const POSTER_FALLBACK = SERVICE_IMAGES.houses;

export type ProjectVideo = {
  src: string;
  title: string;
  poster: string;
};

export type ProjectMedia = {
  id: string;
  title: string;
  images: string[];
  videos: ProjectVideo[];
};

function posterFor(projectImages: string[], i: number): string {
  if (projectImages.length === 0) return POSTER_FALLBACK;
  return projectImages[Math.min(i, projectImages.length - 1)];
}

function titleFromFilename(file: string): string {
  const base = file.replace(/\.[^.]+$/i, "");
  return base.replace(/_/g, " ");
}

function videosFromFolder(
  folder: string,
  files: string[],
  projectImages: string[],
): ProjectVideo[] {
  return files.map((file, i) => ({
    src: `/videos/${folder}/${file}`,
    title: titleFromFilename(file),
    poster: posterFor(projectImages, i),
  }));
}

/* ─── Галерея по объектам (имена файлов = как в `public/gallery/<id>/`) ─── */

const GALLERY_FAHVERK: string[] = [
  "/gallery/fahverk/photo_1_2026-04-04_12-52-56.jpg",
  "/gallery/fahverk/photo_4_2026-04-04_12-52-56.jpg",
];

const GALLERY_KROVLYA: string[] = [
  "/gallery/krovlya/photo_11_2026-04-04_12-52-56.jpg",
  "/gallery/krovlya/photo_12_2026-04-04_12-52-56.jpg",
  "/gallery/krovlya/photo_13_2026-04-04_12-52-56.jpg",
];

const GALLERY_YAHROM: string[] = [
  "/gallery/yahrom/1.jpeg",
  "/gallery/yahrom/2.jpeg",
  "/gallery/yahrom/3.jpeg",
  "/gallery/yahrom/4.jpeg",
  "/gallery/yahrom/5.jpeg",
  "/gallery/yahrom/6.jpeg",
  "/gallery/yahrom/7.jpeg",
  "/gallery/yahrom/8.jpeg",
  "/gallery/yahrom/9.jpeg",
  "/gallery/yahrom/10.jpeg",
  "/gallery/yahrom/11.jpeg",
  "/gallery/yahrom/12.jpeg",
  "/gallery/yahrom/13.jpeg",
  "/gallery/yahrom/14.jpeg",
  "/gallery/yahrom/15.jpeg",
  "/gallery/yahrom/photo_3_2026-04-04_12-52-56.jpg",
  "/gallery/yahrom/photo_7_2026-04-04_12-52-56.jpg",
  "/gallery/yahrom/photo_8_2026-04-04_12-52-56.jpg",
  "/gallery/yahrom/photo_9_2026-04-04_12-52-56.jpg",
];

/* ─── Видео: имена файлов в `public/videos/<id>/` (порядок = на сайте) ─── */

const FILES_FAHVERK = [
  "11.mp4",
  "12.mp4",
  "fahverk1.mp4",
  "fahverk2.MOV",
  "fahverk3.mp4",
] as const;

const FILES_KROVLYA = [
  "IMG_4556.MOV",
  "IMG_5387.MOV",
  "IMG_6182.MOV",
  "IMG_6291.MP4",
  "IMG_8361.MOV",
] as const;

const FILES_POLUOSTROV = [
  "IMG_5537.MOV",
  "IMG_5550.MOV",
  "IMG_5637.MOV",
  "IMG_5638.MOV",
  "IMG_5684.MOV",
  "IMG_5686.MOV",
  "IMG_5718.MOV",
  "IMG_5743.MOV",
  "IMG_8736.MOV",
  "IMG_8768.MOV",
] as const;

const FILES_SHEMYAKINO = ["IMG_7395.MOV", "IMG_8919.MOV"] as const;

const FILES_YAHROM = [
  "IMG_1451.MOV",
  "IMG_2207.MOV",
  "IMG_2211.MOV",
  "IMG_9264.MOV",
  "IMG_9571.MOV",
  "IMG_9643.MOV",
] as const;

/** Галерея и видео по объектам. */
export const PROJECTS_MEDIA: ProjectMedia[] = [
  {
    id: "fahverk",
    title: "Фахверк",
    images: GALLERY_FAHVERK,
    videos: videosFromFolder("fahverk", [...FILES_FAHVERK], GALLERY_FAHVERK),
  },
  {
    id: "yahrom",
    title: "Яхрома",
    images: GALLERY_YAHROM,
    videos: videosFromFolder("yahrom", [...FILES_YAHROM], GALLERY_YAHROM),
  },
  {
    id: "krovlya",
    title: "Кровля",
    images: GALLERY_KROVLYA,
    videos: videosFromFolder("krovlya", [...FILES_KROVLYA], GALLERY_KROVLYA),
  },
  {
    id: "poluostrov",
    title: "Полуостров",
    images: [],
    videos: videosFromFolder("poluostrov", [...FILES_POLUOSTROV], []),
  },
  {
    id: "shemyakino",
    title: "Шемякино",
    images: [],
    videos: videosFromFolder("shemyakino", [...FILES_SHEMYAKINO], []),
  },
];

/** @deprecated Используйте PROJECTS_MEDIA. */
export const GALLERY_IMAGES: string[] =
  PROJECTS_MEDIA.find((p) => p.images.length > 0)?.images.slice(0, 6) ?? [];

/** @deprecated Используйте PROJECTS_MEDIA. */
export const GALLERY_IMAGES_MOCK_EXTRA: string[] = (() => {
  const first = PROJECTS_MEDIA.find((p) => p.images.length > 0)?.images ?? [];
  return first.slice(6);
})();

/** @deprecated Используйте PROJECTS_MEDIA. */
export const MEDIA = {
  videos: PROJECTS_MEDIA.flatMap((p) => p.videos),
} as const;
