import { Pressable, Text, View } from "react-native";
import { styles } from "@/features/post/styles/post.styles";
import { colors } from "@/theme/colors";

type SourceTabsProps = {
  active: "library" | "camera";
  onChange: (source: "library" | "camera") => void;
};

export function SourceTabs({ active, onChange }: SourceTabsProps) {
  const dark = active === "camera";

  return (
    <View style={styles.sourceTabs}>
      {(["library", "camera"] as const).map((source) => (
        <Pressable
          key={source}
          onPress={() => onChange(source)}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityState={{ selected: active === source }}
        >
          <Text
            style={{
              fontWeight: "600",
              textTransform: "capitalize",
              color: active === source ? (dark ? colors.white : colors.black) : colors.gray,
            }}
          >
            {source}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
