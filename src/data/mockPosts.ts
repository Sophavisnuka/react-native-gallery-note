import type { Post } from "@/models/Post";

export const posts: Post[] = [
  { id: "1", image: require("@/assets/images/mocks/IMG_20261123_170016.jpg"), caption: "Angkor Wat Temple" },
  { id: "2", image: require("@/assets/images/mocks/IMG_20261206_111414.jpg"), caption: "Second moment" },
  { id: "3", image: require("@/assets/images/mocks/-2147483648_-213099.jpeg"), caption: "Third moment" },
  { id: "4", image: require("@/assets/images/mocks/-2147483648_-213105.jpeg"), caption: "Fourth moment" },
];
