import { useWindowDimensions, View } from "react-native";
import { GalleryTile } from "@/features/gallery/components/GalleryTile";
import type { GalleryPhoto } from "@/features/gallery/hooks/useGallery";
import { styles } from "@/features/gallery/styles/gallery.styles";

// Three photos make one large tile beside two small ones. Fewer share the width.
export function AlbumRow({ photos }: { photos: GalleryPhoto[] }) {
  const width = useWindowDimensions().width - 28; // 14px padding on each side
  const small = (width - 4) / 3;
  const large = small * 2 + 2;

  if (photos.length === 3) {
    return (
      <View style={styles.albumRow}>
        <GalleryTile photo={photos[0]} width={large} height={large} />
        <View style={styles.column}>
          <GalleryTile photo={photos[1]} width={small} height={small} />
          <GalleryTile photo={photos[2]} width={small} height={small} />
        </View>
      </View>
    );
  }

  const tile = (width - 2 * (photos.length - 1)) / photos.length;
  return (
    <View style={styles.albumRow}>
      {photos.map((photo) => (
        <GalleryTile key={photo.key} photo={photo} width={tile} height={Math.min(tile, large)} />
      ))}
    </View>
  );
}
