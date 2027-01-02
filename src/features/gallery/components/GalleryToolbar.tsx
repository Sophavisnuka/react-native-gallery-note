import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, View } from "react-native";
import { filters, type Filter, type ViewMode } from "@/features/gallery/hooks/useGallery";
import { styles } from "@/features/gallery/styles/gallery.styles";
import { colors } from "@/theme/colors";

const modes = [
  { value: "grid", icon: "grid-outline", label: "Grid view" },
  { value: "album", icon: "albums-outline", label: "Album view" },
] as const;

type Props = {
  filter: Filter;
  onFilter: (filter: Filter) => void;
  mode: ViewMode;
  onMode: (mode: ViewMode) => void;
};

export function GalleryToolbar({ filter, onFilter, mode, onMode }: Props) {
  return (
    <View style={styles.toolbar}>
      <View style={styles.chips}>
        {filters.map((name) => (
          <Pressable
            key={name}
            style={[styles.chip, filter === name && styles.chipActive]}
            onPress={() => onFilter(name)}
            accessibilityRole="button"
            accessibilityState={{ selected: filter === name }}
          >
            <Text style={[styles.chipText, filter === name && styles.chipTextActive]}>{name}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.segment}>
        {modes.map(({ value, icon, label }) => (
          <Pressable
            key={value}
            style={[styles.segmentItem, mode === value && styles.segmentItemActive]}
            onPress={() => onMode(value)}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected: mode === value }}
          >
            <Ionicons name={icon} size={16} color={mode === value ? colors.white : colors.black} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
