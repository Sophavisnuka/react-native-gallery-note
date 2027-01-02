import { router } from "expo-router";
import { Alert } from "react-native";
import { deleteDraft, publishDraft, usePostStore } from "@/data/postStore";
import type { Draft } from "@/models/Post";

const DAY = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function timeLabel(time: number) {
  const age = Date.now() - time;
  if (age < 60 * 60 * 1000) return "just now";
  if (age < DAY) return `${Math.floor(age / (60 * 60 * 1000))}h ago`;
  const date = new Date(time);
  return age < 7 * DAY ? WEEKDAYS[date.getDay()] : `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

export function draftDetail(draft: Draft) {
  if (draft.status === "failed") return "Upload stopped. Photo is safe.";
  const visibility = draft.visibility === "private" ? "Private" : "Public";
  const action = draft.status === "waiting" ? "saved offline," : "edited";
  return `${visibility} · ${action} ${timeLabel(draft.updatedAt)}`;
}

export function useDrafts() {
  const { drafts } = usePostStore();

  const edit = (id: string) => router.navigate({ pathname: "/post", params: { draftId: id } });

  const remove = (id: string) =>
    Alert.alert("Delete draft?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteDraft(id) },
    ]);

  return { drafts, publish: publishDraft, edit, remove };
}
