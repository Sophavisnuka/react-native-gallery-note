import { FlatList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DraftRow } from "@/features/draft/components/DraftRow";
import { useDrafts } from "@/features/draft/hooks/useDrafts";
import { styles } from "@/features/draft/styles/draft.styles";

export function DraftsScreen() {
  const { drafts, publish, edit, remove } = useDrafts();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Drafts</Text>
        <Text style={styles.muted}>{drafts.length} on this phone</Text>
      </View>
      <Text style={styles.note}>Nothing is published until you tap Publish.</Text>
      <FlatList
        data={drafts}
        keyExtractor={(draft) => draft.id}
        ListEmptyComponent={<Text style={styles.empty}>No drafts</Text>}
        renderItem={({ item }) => (
          <DraftRow
            draft={item}
            onPublish={() => publish(item.id)}
            onEdit={() => edit(item.id)}
            onDelete={() => remove(item.id)}
          />
        )}
      />
    </View>
  );
}
