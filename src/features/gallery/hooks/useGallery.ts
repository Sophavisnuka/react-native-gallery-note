import { useState } from "react";
import { usePostStore } from "@/data/postStore";
import type { Photo, Visibility } from "@/models/Post";

export const filters = ["All", "Private", "Public"] as const;
export type Filter = (typeof filters)[number];
export type ViewMode = "grid" | "album";

export type GalleryPhoto = { key: string; source: Photo; visibility: Visibility; createdAt: number; location?: string };

// One section per month and place. Its data is rows of up to three photos.
export type Album = { key: string; title: string; location?: string; data: GalleryPhoto[][] };

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function groupAlbums(photos: GalleryPhoto[]): Album[] {
  const groups = new Map<string, { title: string; location?: string; photos: GalleryPhoto[] }>();
  for (const photo of photos) {
    const date = new Date(photo.createdAt);
    const title = `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
    const key = `${title}|${photo.location ?? ""}`;
    const group = groups.get(key) ?? { title, location: photo.location, photos: [] };
    group.photos.push(photo);
    groups.set(key, group);
  }
  return [...groups].map(([key, { photos: items, ...group }]) => ({
    ...group,
    key,
    data: Array.from({ length: Math.ceil(items.length / 3) }, (_, i) => items.slice(i * 3, i * 3 + 3)),
  }));
}

export function useGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [mode, setMode] = useState<ViewMode>("album");
  const { posts } = usePostStore();

  const photos: GalleryPhoto[] = [...posts]
    .sort((a, b) => b.createdAt - a.createdAt)
    .flatMap((post) =>
      (post.images ?? [post.image]).map((source, index) => ({
        key: `${post.id}-${index}`,
        source,
        visibility: post.visibility ?? "public",
        createdAt: post.createdAt,
        location: post.location,
      })),
    )
    .filter((photo) => filter === "All" || photo.visibility === filter.toLowerCase());

  return { filter, setFilter, mode, setMode, photos, albums: groupAlbums(photos) };
}
