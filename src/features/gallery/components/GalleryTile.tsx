import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { View } from "react-native";
import type { GalleryPhoto } from "@/features/gallery/hooks/useGallery";
import { styles } from "@/features/gallery/styles/gallery.styles";
import { colors } from "@/theme/colors";

export function GalleryTile({ photo, width, height }: { photo: GalleryPhoto; width: number; height: number }) {
  return (
    <View style={{ width, height }}>
      <Image source={photo.source} style={{ width, height, borderRadius: 10 }} contentFit="cover" />
      {photo.visibility === "private" && (
        <View style={styles.lock} accessibilityLabel="Private">
          <Ionicons name="lock-closed-outline" size={12} color={colors.black} />
        </View>
      )}
    </View>
  );
}
