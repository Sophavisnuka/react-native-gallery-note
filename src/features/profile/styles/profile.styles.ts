import { StyleSheet } from "react-native";
import { colors } from "@/theme/colors";

export const styles = StyleSheet.create({
  coverWrap: {
    marginHorizontal: -14, // the cover has no side padding
  },
  cover: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
  list: {
    paddingHorizontal: 14, // same sides as Home
  },
  roundButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.overlay,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    alignItems: "center", // centers the avatar and text
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: colors.white,
    marginTop: -48, // pull half of it up over the cover
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 8,
  },
  bio: {
    textAlign: "center",
    marginTop: 4,
  },
  stats: {
    flexDirection: "row",
    gap: 32,
    marginTop: 14,
  },
  editButton: {
    alignSelf: "stretch",
    alignItems: "center",
    paddingVertical: 10,
    marginTop: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  collectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  empty: {
    textAlign: "center",
    color: colors.gray,
    padding: 30,
  },
});
