import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, BackHandler } from "react-native";
import { publishPost, saveDraft } from "@/data/postStore";
import type { Post, Visibility } from "@/models/Post";

export const MAX_PHOTOS = 15;

export function usePost() {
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
  };

  const close = () => {
    reset();
    router.navigate("/");
  };

  const buildPost = (): Post => {
    const images = selected.map((uri) => ({ uri }));
    return { id: Date.now().toString(), image: images[0], images, caption: caption.trim(), visibility };
  };

  const publish = () => {
    publishPost(buildPost());
    reset();
    router.navigate(visibility === "public" ? "/" : "/profile");
  };

  const saveToDrafts = () => {
    saveDraft(buildPost());
    reset();
    router.navigate("/draft");
  };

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
