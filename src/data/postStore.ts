import { useSyncExternalStore } from "react";
import { posts as mockPosts } from "@/data/mockPosts";
import type { Post } from "@/models/Post";

// In memory only for now: new posts and drafts are lost when the app restarts.
let state: { posts: Post[]; drafts: Post[] } = { posts: mockPosts, drafts: [] };
const listeners = new Set<() => void>();

function setState(next: typeof state) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const publishPost = (post: Post) => setState({ ...state, posts: [post, ...state.posts] });
export const saveDraft = (draft: Post) => setState({ ...state, drafts: [draft, ...state.drafts] });
export const usePostStore = () => useSyncExternalStore(subscribe, () => state, () => state);
