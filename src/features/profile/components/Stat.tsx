import { Text, View } from "react-native";
import { styles } from "@/features/profile/styles/stat.styles";

export function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
