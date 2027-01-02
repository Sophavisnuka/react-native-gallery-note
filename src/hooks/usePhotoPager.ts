import { useState } from "react";
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from "react-native";

// Tracks the pager's width and which photo is showing.
export function usePhotoPager() {
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(0);

  const onLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width) setPage(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return { width, page, onLayout, onScroll };
}
