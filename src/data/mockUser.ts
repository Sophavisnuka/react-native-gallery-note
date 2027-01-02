import type { User } from "@/models/User";

export const currentUser: User = {
  name: "Visnuka",
  location: "Siem Reap - 30mn",
  bio: "Weekends away from Phnom Penh. Mostly late afternoons.",
  avatar: require("@/assets/images/mocks/IMG_4631.jpg"),
  followers: 0,
  following: 0,
};
