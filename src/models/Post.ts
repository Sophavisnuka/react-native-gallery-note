import type { ImageSource } from "expo-image";

export type Photo = ImageSource | number;
export type Visibility = "public" | "private";

export type Post = {
  id: string;
  image: Photo; // cover (first photo)
  images?: Photo[]; // set when a post has its own list of photos
  caption: string;
  visibility?: Visibility; // public when not set
  createdAt: number;
  location?: string;
};

export type DraftStatus = "draft" | "waiting" | "failed";

export type Draft = Post & {
  status: DraftStatus;
  updatedAt: number;
};
