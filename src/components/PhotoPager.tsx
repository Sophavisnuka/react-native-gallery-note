import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";
import { usePhotoPager } from "@/hooks/usePhotoPager";
import { styles } from "@/styles/photoPager.styles";
import type { Photo } from "@/models/Post";

type PhotoPagerProps = {
  photos: Photo[];
  aspectRatio: number;
  borderRadius?: number;
};

// Swipe sideways to see every photo of a post.
export function PhotoPager({ photos, aspectRatio, borderRadius = 0 }: PhotoPagerProps) {
  const { width, page, onLayout, onScroll } = usePhotoPager();

  return (
    <View
      style={{ width: "100%", aspectRatio, borderRadius, overflow: "hidden" }}
      onLayout={onLayout}
    >
      <ScrollView
        horizontal
        pagingEnabled
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={onScroll}
      >
        {photos.map((photo, index) => (
          <Image key={index} source={photo} style={{ width, height: "100%" }} contentFit="cover" />
        ))}
      </ScrollView>
      {photos.length > 1 && (
        <View style={styles.counter}>
          <Text style={styles.counterText}>
            {page + 1}/{photos.length}
          </Text>
        </View>
      )}
    </View>
  );
}
