import type { ImageSource } from "expo-image";

export type User = {
  name: string;
  location: string;
  bio: string;
  avatar: ImageSource | number;
  followers: number;
  following: number;
};
