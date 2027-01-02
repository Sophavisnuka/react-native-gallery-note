import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { FlatList, Linking, Pressable, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "@/features/post/styles/post.styles";
import { SourceTabs } from "@/features/post/components/SourceTabs";
import { useLibrary } from "@/features/post/hooks/useLibrary";
import type { PostState } from "@/features/post/hooks/usePost";
import { MAX_PHOTOS } from "@/features/post/hooks/usePost";
import { colors } from "@/theme/colors";

export function LibraryStep({ post }: { post: PostState }) {
  const { permission, requestPermission, photos, failed, loadMore } = useLibrary();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const tileSize = (width - 6) / 4; // 4 columns with three 2px gaps
  const data = [...post.captured, ...photos.filter((uri) => !post.captured.includes(uri))];
  const empty = post.selected.length === 0;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={post.close} hitSlop={12} accessibilityRole="button" accessibilityLabel="Close">
          <Ionicons name="close" size={24} color={colors.black} />
        </Pressable>
        <Text style={styles.headerTitle}>New post</Text>
        <Pressable
          style={[styles.nextButton, empty && { opacity: 0.4 }]}
          onPress={() => post.setStep("details")}
          disabled={empty}
          accessibilityRole="button"
        >
          <Text style={styles.nextText}>Next</Text>
        </Pressable>
      </View>

      <View style={[styles.preview, { height: Math.min(width, height * 0.45) }]}>
        {post.preview ? (
          <Image source={{ uri: post.preview }} style={styles.fill} contentFit="cover" />
        ) : (
          <Text style={styles.muted}>Select up to {MAX_PHOTOS} photos</Text>
        )}
      </View>

      <View style={styles.recentRow}>
        <Text style={{ fontWeight: "600" }}>
          Recent{empty ? "" : ` (${post.selected.length}/${MAX_PHOTOS})`}
        </Text>
        <Pressable onPress={post.openSystemPicker} hitSlop={12} accessibilityRole="button">
          <Text style={styles.muted}>On this phone</Text>
        </Pressable>
      </View>

      {permission && !permission.granted && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Allow access to your photos to see them here.</Text>
          <Pressable
            style={styles.chooseButton}
            onPress={() => (permission.canAskAgain ? requestPermission() : Linking.openSettings())}
            accessibilityRole="button"
          >
            <Text style={styles.nextText}>{permission.canAskAgain ? "Allow access" : "Open settings"}</Text>
          </Pressable>
        </View>
      )}
      {failed && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Your recent photos can’t be shown here.</Text>
          <Pressable style={styles.chooseButton} onPress={post.openSystemPicker} accessibilityRole="button">
            <Text style={styles.nextText}>Choose photos</Text>
          </Pressable>
        </View>
      )}

      <FlatList
        style={{ flex: 1 }}
        data={data}
        keyExtractor={(uri) => uri}
        numColumns={4}
        columnWrapperStyle={{ gap: 2 }}
        ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
        onEndReached={loadMore}
        renderItem={({ item }) => {
          const order = post.selected.indexOf(item) + 1;
          return (
            <Pressable
              onPress={() => post.pressPhoto(item)}
              accessibilityRole="button"
              accessibilityLabel="Photo"
              accessibilityState={{ selected: order > 0 }}
            >
              <Image source={{ uri: item }} style={{ width: tileSize, height: tileSize }} contentFit="cover" />
              {order > 0 && (
                <View style={styles.selectedTile}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{order}</Text>
                  </View>
                </View>
              )}
            </Pressable>
          );
        }}
      />

      <SourceTabs active="library" onChange={post.setStep} />
    </View>
  );
}
