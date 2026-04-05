export const SERVICE_IMAGES = {
  houses: "/services/house.jpeg",
  apartments: "/services/appartments.jpeg",
} as const;

export type ProjectVideo = {
  src: string;
  title: string;
  /** Всегда без звука в плеере (атрибут `muted`). */
  muted?: boolean;
};

export type ProjectMedia = {
  id: string;
  title: string;
  plainHeading?: boolean;
  images: string[];
  videos: ProjectVideo[];
};

function titleFromFilename(file: string): string {
  const base = file.replace(/\.[^.]+$/i, "");
  return base.replace(/_/g, " ");
}

/** Имена файлов (без пути), для которых звук принудительно выключен. */
const VIDEOS_FORCE_MUTED = new Set(
  [
    "fahverk1.mp4",
    "fahverk2.mp4",
    "11.mp4",
    "IMG_5743.mp4",
    "IMG_8736.mp4",
    "IMG_8768.mp4",
    "IMG_7395.mp4",
    "IMG_2207.mp4",
    "IMG_2211.mp4",
    "IMG_1451.mp4",
    "IMG_9264.mp4",
    "IMG_9571.mp4",
    "IMG_9643.mp4",
  ].map((f) => f.toLowerCase()),
);

function isForceMutedFilename(file: string): boolean {
  return VIDEOS_FORCE_MUTED.has(file.toLowerCase());
}

function videosFromFolder(folder: string, files: string[]): ProjectVideo[] {
  return files.map((file) => ({
    src: `/videos/${folder}/${file}`,
    title: titleFromFilename(file),
    ...(isForceMutedFilename(file) ? { muted: true as const } : {}),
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

const FILES_FAHVERK = ["fahverk1.mp4", "fahverk2.mp4", "11.mp4"] as const;

const FILES_KROVLYA = [
  "IMG_8361.mp4",
  "IMG_6182.mp4",
  "IMG_4556.mp4",
  "IMG_6291.MP4",
] as const;

const FILES_POLUOSTROV = [
  "IMG_8768.mp4",
  "IMG_8736.mp4",
  "IMG_5550.mp4",
  "IMG_5637.mp4",
  "IMG_5743.mp4",
] as const;

const FILES_SHEMYAKINO = ["IMG_8919.mp4", "IMG_7395.mp4"] as const;

const FILES_YAHROM = [
  "IMG_2207.mp4",
  "IMG_2211.mp4",
  "IMG_1451.mp4",
  "IMG_9264.mp4",
  "IMG_9571.mp4",
  "IMG_9643.mp4",
] as const;

/** Галерея и видео по объектам. */
export const PROJECTS_MEDIA: ProjectMedia[] = [
  {
    id: "yahrom",
    title: "Яхрома",
    images: GALLERY_YAHROM,
    videos: videosFromFolder("yahrom", [...FILES_YAHROM]),
  },
  {
    id: "fahverk",
    title: "Фахверк",
    images: GALLERY_FAHVERK,
    videos: videosFromFolder("fahverk", [...FILES_FAHVERK]),
  },
  {
    id: "poluostrov",
    title: "Полуостров",
    images: [],
    videos: videosFromFolder("poluostrov", [...FILES_POLUOSTROV]),
  },
  {
    id: "krovlya",
    title: "Кровельные работы",
    plainHeading: true,
    images: GALLERY_KROVLYA,
    videos: videosFromFolder("krovlya", [...FILES_KROVLYA]),
  },
  {
    id: "shemyakino",
    title: "Шемякино",
    images: [],
    videos: videosFromFolder("shemyakino", [...FILES_SHEMYAKINO]),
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
