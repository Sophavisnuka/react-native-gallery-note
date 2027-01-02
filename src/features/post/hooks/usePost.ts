import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, BackHandler, Image } from "react-native";
import { getDraft, publishPost, saveDraft } from "@/data/postStore";
import type { Photo, Post, Visibility } from "@/models/Post";

export const MAX_PHOTOS = 15;

// Bundled photos are numbers; the post screen works with URIs.
const uriOf = (photo: Photo) =>
  typeof photo === "number" ? Image.resolveAssetSource(photo)!.uri : (photo as { uri: string }).uri;

export function usePost() {
  const { draftId } = useLocalSearchParams<{ draftId?: string }>();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [step, setStep] = useState<"library" | "camera" | "details">("library");
  const [selected, setSelected] = useState<string[]>([]);
  const [preview, setPreview] = useState<string | null>(null);
  const [captured, setCaptured] = useState<string[]>([]);
  const [caption, setCaption] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("public");

  const showLimit = () => Alert.alert("Limit reached", `You can post up to ${MAX_PHOTOS} photos.`);

  // Tap adds a photo. Tapping the photo in the preview again removes it.
  const pressPhoto = (uri: string) => {
    if (!selected.includes(uri)) {
      if (selected.length >= MAX_PHOTOS) return showLimit();
      setSelected([...selected, uri]);
      setPreview(uri);
    } else if (preview !== uri) {
      setPreview(uri);
    } else {
      const rest = selected.filter((item) => item !== uri);
      setSelected(rest);
      setPreview(rest.at(-1) ?? null);
    }
  };

  const addCaptured = (uri: string) => {
    setCaptured((current) => [uri, ...current]);
    if (selected.length < MAX_PHOTOS) {
      setSelected([...selected, uri]);
      setPreview(uri);
    } else {
      showLimit();
    }
    setStep("library");
  };

  // The phone's own picker, for albums or when the grid cannot be read.
  const openSystemPicker = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: MAX_PHOTOS,
      orderedSelection: true,
      quality: 0.8,
    });
    if (result.canceled) return;
    const uris = result.assets.slice(0, MAX_PHOTOS).map((asset) => asset.uri);
    setCaptured((current) => [...uris.filter((uri) => !current.includes(uri)), ...current]);
    setSelected(uris);
    setPreview(uris[0] ?? null);
  };

  const reset = () => {
    setStep("library");
    setSelected([]);
    setPreview(null);
    setCaptured([]);
    setCaption("");
    setVisibility("public");
    setEditingId(null);
  };

  const close = () => {
    reset();
    router.navigate("/");
  };

  const buildPost = (): Post => {
    const images = selected.map((uri) => ({ uri }));
    const now = Date.now();
    const id = editingId ?? now.toString();
    return { id, image: images[0], images, caption: caption.trim(), visibility, createdAt: now };
  };

  const publish = () => {
    publishPost(buildPost());
    reset();
    router.navigate(visibility === "public" ? "/" : "/profile");
  };

  const saveToDrafts = () => {
    saveDraft({ ...buildPost(), status: "draft", updatedAt: Date.now() });
    reset();
    router.navigate("/draft");
  };

  // "Edit" on the Drafts screen opens this screen with the draft to load.
  useFocusEffect(
    useCallback(() => {
      if (!draftId) return;
      router.setParams({ draftId: undefined });
      const draft = getDraft(draftId);
      if (!draft) return;
      const uris = (draft.images ?? [draft.image]).map(uriOf);
      setEditingId(draft.id);
      setCaptured(uris);
      setSelected(uris);
      setPreview(uris[0] ?? null);
      setCaption(draft.caption);
      setVisibility(draft.visibility ?? "public");
      setStep("details");
    }, [draftId]),
  );

  // Android back button goes to the previous step instead of leaving the screen.
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
        if (step === "library") return false;
        setStep("library");
        return true;
      });
      return () => subscription.remove();
    }, [step]),
  );

  return {
    step,
    setStep,
    selected,
    preview,
    captured,
    caption,
    setCaption,
    visibility,
    setVisibility,
    pressPhoto,
    addCaptured,
    openSystemPicker,
    close,
    publish,
    saveToDrafts,
  };
}

export type PostState = ReturnType<typeof usePost>;
