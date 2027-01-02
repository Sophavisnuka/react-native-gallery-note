import { StyleSheet } from "react-native";
import { colors } from "@/theme/colors";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white, paddingHorizontal: 14 }, // same sides as Home
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 12 },
  title: { fontSize: 22, fontWeight: "700" },
  muted: { color: colors.gray, fontSize: 12 },
  toolbar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 14 },
  chips: { flexDirection: "row", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  chipActive: { backgroundColor: colors.black, borderColor: colors.black },
  chipText: { fontWeight: "600", color: colors.black },
  chipTextActive: { color: colors.white },
  segment: { flexDirection: "row", padding: 3, borderRadius: 20, backgroundColor: colors.divider },
  segmentItem: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 16 },
  segmentItemActive: { backgroundColor: colors.black },
  albumHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12 },
  albumTitle: { fontWeight: "600" },
  albumRow: { flexDirection: "row", gap: 2, marginBottom: 2 },
  column: { gap: 2 },
  lock: {
    position: "absolute",
    right: 6,
    bottom: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.overlay,
  },
  empty: { textAlign: "center", color: colors.gray, padding: 30 },
});
