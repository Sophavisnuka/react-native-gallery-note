import type { Draft, DraftStatus, Photo, Visibility } from "@/models/Post";

const HOUR = 60 * 60 * 1000;

const draft = (id: string, image: Photo, caption: string, status: DraftStatus, visibility: Visibility, updatedAt: number): Draft => ({
  id,
  image,
  images: [image],
  caption,
  status,
  visibility,
  createdAt: updatedAt,
  updatedAt,
});

// "waiting" and "failed" are examples only: the app has no upload yet.
export const drafts: Draft[] = [
  draft("d1", require("@/assets/images/mocks/IMG_20261206_111414.jpg"), "First coffee, before anyone else woke up.", "waiting", "public", Date.now() - 2 * HOUR),
  draft("d2", require("@/assets/images/mocks/-2147483648_-213099.jpeg"), "The moat, just before closing.", "failed", "public", Date.now() - 20 * HOUR),
  draft("d3", require("@/assets/images/mocks/IMG_4631.jpg"), "Kampot, doing nothing.", "draft", "public", Date.now() - 5 * 24 * HOUR),
  draft("d4", require("@/assets/images/mocks/-2147483648_-213105.jpeg"), "", "draft", "private", new Date(2026, 10, 23).getTime()),
];
