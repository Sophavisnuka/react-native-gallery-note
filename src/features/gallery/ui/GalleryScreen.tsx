import { FlatList, SectionList, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlbumRow } from "@/features/gallery/components/AlbumRow";
import { GalleryTile } from "@/features/gallery/components/GalleryTile";
import { GalleryToolbar } from "@/features/gallery/components/GalleryToolbar";
import { useGallery } from "@/features/gallery/hooks/useGallery";
import { styles } from "@/features/gallery/styles/gallery.styles";

export function GalleryScreen() {
  const { filter, setFilter, mode, setMode, photos, albums } = useGallery();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const tileSize = (width - 28 - 4) / 3; // 3 columns, two 2px gaps, 14px sides
  const empty = <Text style={styles.empty}>No {filter === "All" ? "" : `${filter.toLowerCase()} `}photos yet</Text>;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Gallery</Text>
        <Text style={styles.muted}>{photos.length} {photos.length === 1 ? "moment" : "moments"}</Text>
      </View>
      <GalleryToolbar filter={filter} onFilter={setFilter} mode={mode} onMode={setMode} />

      {mode === "grid" ? (
        <FlatList
          key="grid"
          showsVerticalScrollIndicator={false}
          data={photos}
          keyExtractor={(photo) => photo.key}
          numColumns={3}
          columnWrapperStyle={{ gap: 2 }}
          ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
          ListEmptyComponent={empty}
          renderItem={({ item }) => <GalleryTile photo={item} width={tileSize} height={tileSize} />}
        />
      ) : (
        <SectionList
          key="album"
          showsVerticalScrollIndicator={false}
          sections={albums}
          keyExtractor={(row) => row[0].key}
          stickySectionHeadersEnabled={false}
          ListEmptyComponent={empty}
          renderSectionHeader={({ section }) => (
            <View style={styles.albumHeader}>
              <Text style={styles.albumTitle}>{section.title}</Text>
              <Text style={styles.muted}>{section.location}</Text>
            </View>
          )}
          renderItem={({ item }) => <AlbumRow photos={item} />}
        />
      )}
    </View>
  );
}
