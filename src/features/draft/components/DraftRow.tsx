import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { draftDetail } from "@/features/draft/hooks/useDrafts";
import { styles } from "@/features/draft/styles/draft.styles";
import type { Draft } from "@/models/Post";
import { colors } from "@/theme/colors";

const badges = {
  draft: { label: "Draft", icon: "pencil-outline" },
  waiting: { label: "Waiting to Upload", icon: "time-outline" },
  failed: { label: "Failed", icon: "alert-circle-outline" },
} as const;

type Props = { draft: Draft; onPublish: () => void; onEdit: () => void; onDelete: () => void };

export function DraftRow({ draft, onPublish, onEdit, onDelete }: Props) {
  const failed = draft.status === "failed";
  const badge = badges[draft.status];

  return (
    <View style={styles.row}>
      <Image source={draft.image} style={styles.photo} contentFit="cover" />
      <View style={styles.body}>
        <View style={[styles.badge, failed && styles.badgeFailed]}>
          <Ionicons name={badge.icon} size={12} color={failed ? colors.white : colors.black} />
          <Text style={[styles.badgeText, failed && styles.badgeTextFailed]}>{badge.label}</Text>
        </View>
        <View>
          <Text style={[styles.caption, !draft.caption && { color: colors.gray }]} numberOfLines={2}>
            {draft.caption || "No caption yet"}
          </Text>
          <Text style={styles.muted}>{draftDetail(draft)}</Text>
        </View>
        <View style={styles.actions}>
          <Pressable style={styles.primaryButton} onPress={onPublish} accessibilityRole="button">
            <Text style={styles.primaryText}>{failed ? "Try again" : "Publish"}</Text>
          </Pressable>
          <Pressable onPress={onEdit} hitSlop={10} accessibilityRole="button">
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
          <Pressable style={styles.delete} onPress={onDelete} hitSlop={10} accessibilityRole="button" accessibilityLabel="Delete draft">
            <Ionicons name="trash-outline" size={18} color={colors.black} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
