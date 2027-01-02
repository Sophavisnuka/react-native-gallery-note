import { StyleSheet } from "react-native";
import { colors } from "@/theme/colors";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white, paddingHorizontal: 14 }, // same sides as Home
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 12 },
  title: { fontSize: 22, fontWeight: "700" },
  muted: { color: colors.gray, fontSize: 12 },
  note: { color: colors.gray, fontSize: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.divider },
  row: { flexDirection: "row", gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.divider },
  photo: { width: 84, height: 128, borderRadius: 10 },
  body: { flex: 1, gap: 6 },
  badge: { flexDirection: "row", alignSelf: "flex-start", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  badgeFailed: { backgroundColor: colors.black, borderColor: colors.black },
  badgeText: { fontSize: 11, fontWeight: "600", color: colors.black },
  badgeTextFailed: { color: colors.white },
  caption: { fontSize: 14, color: colors.black },
  actions: { flexDirection: "row", alignItems: "center", gap: 18, marginTop: "auto" },
  primaryButton: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 18, backgroundColor: colors.black },
  primaryText: { color: colors.white, fontWeight: "600" },
  editText: { fontWeight: "600" },
  delete: { marginLeft: "auto" },
  empty: { textAlign: "center", color: colors.gray, padding: 30 },
});
