import type { Post } from "@/models/Post";

const on = (year: number, month: number, day: number) => new Date(year, month - 1, day).getTime();

export const posts: Post[] = [
  { id: "1", image: require("@/assets/images/mocks/IMG_20261123_170016.jpg"), caption: "Angkor Wat Temple", createdAt: on(2026, 12, 20), location: "Khnong Psar" },
  { id: "2", image: require("@/assets/images/mocks/IMG_20261206_111414.jpg"), caption: "Second moment", createdAt: on(2026, 12, 6), location: "Khnong Psar" },
  { id: "5", image: require("@/assets/images/mocks/IMG_4631.jpg"), caption: "Fifth moment", createdAt: on(2026, 12, 5), location: "Khnong Psar", visibility: "private" },
  { id: "3", image: require("@/assets/images/mocks/-2147483648_-213099.jpeg"), caption: "Third moment", createdAt: on(2026, 11, 23), location: "Siem Reap" },
  { id: "4", image: require("@/assets/images/mocks/-2147483648_-213105.jpeg"), caption: "Fourth moment", createdAt: on(2026, 11, 14), location: "Siem Reap" },
  { id: "6", image: require("@/assets/images/mocks/IMG_20261123_170016.jpg"), caption: "Sixth moment", createdAt: on(2026, 11, 2), location: "Siem Reap", visibility: "private" },
];
