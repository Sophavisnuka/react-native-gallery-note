import { useFocusEffect } from "expo-router";
import {
  AssetField,
  getPermissionsAsync,
  MediaType,
  type PermissionResponse,
  Query,
  requestPermissionsAsync,
} from "expo-media-library";
import { useCallback, useRef, useState } from "react";

const PAGE_SIZE = 60;

// Reads the photos on the phone, newest first, one page at a time.
export function useLibrary() {
  const [permission, setPermission] = useState<PermissionResponse | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);
  const count = useRef(PAGE_SIZE);
  const hasMore = useRef(true);
  const granted = permission?.granted ?? false;

  const load = useCallback(async (limit: number) => {
    if (loading.current) return;
    loading.current = true;
    try {
      const assets = await new Query()
        .eq(AssetField.MEDIA_TYPE, MediaType.IMAGE)
        .orderBy({ key: AssetField.CREATION_TIME, ascending: false })
        .limit(limit)
        .exe();
      count.current = limit;
      hasMore.current = assets.length === limit;
      setPhotos(assets.map((asset) => asset.id));
      setFailed(false);
    } catch (error) {
      console.warn("Could not read the photo library", error);
      setFailed(true);
    } finally {
      loading.current = false;
    }
  }, []);

  // Expo Go on Android rejects these calls, so errors are caught and the screen offers the system picker.
  const checkPermission = useCallback(async (ask: boolean) => {
    try {
      let response = await getPermissionsAsync(false, ["photo"]);
      if (!response.granted && response.canAskAgain && (ask || response.status === "undetermined")) {
        response = await requestPermissionsAsync(false, ["photo"]);
      }
      setPermission(response);
    } catch {
      setFailed(true);
    }
  }, []);

  const requestPermission = () => checkPermission(true);

  // Check again on every visit: access may have changed in Settings.
  useFocusEffect(
    useCallback(() => {
      checkPermission(false);
    }, [checkPermission]),
  );

  // Reload on every visit so new photos show up.
  useFocusEffect(
    useCallback(() => {
      if (granted) load(count.current);
    }, [granted, load]),
  );

  const loadMore = () => {
    if (granted && hasMore.current) load(count.current + PAGE_SIZE);
  };

  return { permission, requestPermission, photos, failed, loadMore };
}
