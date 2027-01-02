import Ionicons from "@expo/vector-icons/Ionicons";
import { KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PhotoPager } from "@/components/PhotoPager";
import { styles } from "@/features/post/styles/post.styles";
import type { PostState } from "@/features/post/hooks/usePost";
import { colors } from "@/theme/colors";

export function DetailsStep({ post }: { post: PostState }) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView style={[styles.screen, { paddingTop: insets.top }]} behavior="padding">
      <View style={styles.header}>
        <Pressable onPress={() => post.setStep("library")} hitSlop={12} accessibilityRole="button" accessibilityLabel="Back">
          <Ionicons name="chevron-back" size={24} color={colors.black} />
        </Pressable>
        <Text style={styles.headerTitle}>New post</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
        <PhotoPager photos={post.selected.map((uri) => ({ uri }))} aspectRatio={1} />
        <TextInput
          style={styles.caption}
          value={post.caption}
          onChangeText={post.setCaption}
          placeholder="What do you want to remember?"
          placeholderTextColor={colors.gray}
          multiline
        />

        <Pressable style={styles.optionRow} onPress={() => console.log("add music")} accessibilityRole="button">
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="musical-notes-outline" size={18} color={colors.black} />
            <Text style={{ fontWeight: "600" }}>Add music</Text>
          </View>
          <Text style={styles.muted}>Optional</Text>
        </Pressable>

        <View style={styles.optionRow}>
          <View>
            <Text style={{ fontWeight: "600" }}>Who can see it</Text>
            <Text style={styles.muted}>{post.visibility === "public" ? "Shown to everyone" : "Only you"}</Text>
          </View>
          <View style={styles.segment}>
            {(["private", "public"] as const).map((value) => {
              const active = post.visibility === value;
              return (
                <Pressable
                  key={value}
                  style={[styles.segmentItem, active && { backgroundColor: colors.black }]}
                  onPress={() => post.setVisibility(value)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text
                    style={{ fontWeight: "600", textTransform: "capitalize", color: active ? colors.white : colors.black }}
                  >
                    {value}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.actions, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable style={styles.draftButton} onPress={post.saveToDrafts} accessibilityRole="button">
          <Text style={{ fontWeight: "600" }}>Save to Drafts</Text>
        </Pressable>
        <Pressable style={styles.publishButton} onPress={post.publish} accessibilityRole="button">
          <Text style={styles.nextText}>Publish</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
