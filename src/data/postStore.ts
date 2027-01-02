import { useSyncExternalStore } from "react";
import { drafts as mockDrafts } from "@/data/mockDrafts";
import { posts as mockPosts } from "@/data/mockPosts";
import type { Draft, Post } from "@/models/Post";

// In memory only for now: new posts and drafts are lost when the app restarts.
let state: { posts: Post[]; drafts: Draft[] } = { posts: mockPosts, drafts: mockDrafts };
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

export const getDraft = (id: string) => state.drafts.find((draft) => draft.id === id);

export const deleteDraft = (id: string) =>
  setState({ ...state, drafts: state.drafts.filter((draft) => draft.id !== id) });

// A draft with the same id as the post is removed, so it is not listed twice.
export const publishPost = (post: Post) =>
  setState({ posts: [post, ...state.posts], drafts: state.drafts.filter((draft) => draft.id !== post.id) });

export const publishDraft = (id: string) => {
  const draft = getDraft(id);
  if (!draft) return;
  const { status, updatedAt, ...post } = draft;
  publishPost({ ...post, createdAt: Date.now() });
};

export const saveDraft = (draft: Draft) =>
  setState({ ...state, drafts: [draft, ...state.drafts.filter((item) => item.id !== draft.id)] });

export const usePostStore = () => useSyncExternalStore(subscribe, () => state, () => state);
