import { useState } from "react";
import { currentUser } from "@/data/mockUser";
import { usePostStore } from "@/data/postStore";

export function useHome() {
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const posts = usePostStore().posts.filter((post) => post.visibility !== "private");

  const toggleLike = (id: string) =>
    setLiked((current) => ({ ...current, [id]: !current[id] }));

  return { user: currentUser, posts, liked, toggleLike };
}
