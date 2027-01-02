import type { ImageSource } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { currentUser } from "@/data/mockUser";
import { usePostStore } from "@/data/postStore";
import type { Photo } from "@/models/Post";

const defaultCover = require("@/assets/images/mocks/IMG_20261123_170016.jpg");

// mock data
const publicPhotos: number[] = [
  require("@/assets/images/mocks/IMG_20261123_170016.jpg"),
  require("@/assets/images/mocks/IMG_20261206_111414.jpg"),
  require("@/assets/images/mocks/-2147483648_-213099.jpeg"),
  require("@/assets/images/mocks/-2147483648_-213105.jpeg"),
  require("@/assets/images/mocks/IMG_4631.jpg"),
];

export const tabs = ["Public", "Private"] as const;

export function useProfile() {
  const [cover, setCover] = useState<ImageSource | number>(defaultCover);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Public");
  // Photos of posts made in the app; the mock posts on Home have no `images` list.
  const created = usePostStore().posts.filter((post) => post.images);
  const photosOf = (visibility: "public" | "private"): Photo[] =>
    created.filter((post) => post.visibility === visibility).flatMap((post) => post.images ?? []);
  const allPublic: Photo[] = [...photosOf("public"), ...publicPhotos];
  const privatePhotos = photosOf("private");

  const changeCover = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });
    if (!result.canceled) {
      setCover({ uri: result.assets[0].uri });
    }
  };

  return {
    user: currentUser,
    cover,
    changeCover,
    tab,
    setTab,
    photos: tab === "Public" ? allPublic : privatePhotos,
    postCount: allPublic.length + privatePhotos.length,
  };
}
