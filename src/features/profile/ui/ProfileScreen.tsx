import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { FlatList, Pressable, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stat } from "@/features/profile/components/Stat";
import { styles } from "@/features/profile/styles/profile.styles";
import { tabs, useProfile } from "@/features/profile/hooks/useProfile";
import { colors } from "@/theme/colors";

export function ProfileScreen() {
  const { user, cover, changeCover, tab, setTab, photos, postCount } = useProfile();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const tileSize = (width - 28 - 4) / 3; // 3 columns, two 2px gaps, 14px sides

  const header = (
    <View>
      <View style={styles.coverWrap}>
        <Image source={cover} style={styles.cover} contentFit="cover" />
        <Pressable
          style={[styles.roundButton, { position: "absolute", top: insets.top + 8, right: 14 }]}
          onPress={() => console.log("settings")}
          accessibilityRole="button"
          accessibilityLabel="Settings"
        >
          <Ionicons name="options-outline" size={20} color={colors.black} />
        </Pressable>
        <Pressable
          style={[styles.roundButton, { position: "absolute", bottom: 10, right: 14 }]}
          onPress={changeCover}
          accessibilityRole="button"
          accessibilityLabel="Change cover photo"
        >
          <Ionicons name="camera-outline" size={20} color={colors.black} />
        </Pressable>
      </View>

      <View style={styles.info}>
        <Image source={user.avatar} style={styles.avatar} contentFit="cover" />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.bio}>{user.bio}</Text>

        <View style={styles.stats}>
          <Stat value={postCount} label="Posts" />
          <Stat value={user.followers} label="Followers" />
          <Stat value={user.following} label="Following" />
        </View>

        <Pressable style={styles.editButton} onPress={() => console.log("edit profile")} accessibilityRole="button">
          <Text style={{ fontWeight: "600" }}>Edit profile</Text>
        </Pressable>
      </View>

      <View style={styles.collectionRow}>
        <Text style={{ fontSize: 16, fontWeight: "600" }}>Collection</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {tabs.map((name) => (
            <Pressable
              key={name}
              style={[styles.chip, tab === name && styles.chipActive]}
              onPress={() => setTab(name)}
              accessibilityRole="button"
              accessibilityState={{ selected: tab === name }}
            >
              <Text style={{ fontWeight: "600", color: tab === name ? colors.white : colors.black }}>{name}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={photos}
      keyExtractor={(_, index) => `${tab}-${index}`}
      numColumns={3}
      columnWrapperStyle={{ gap: 2 }}
      ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={styles.empty}>No {tab.toLowerCase()} photos yet</Text>}
      renderItem={({ item }) => (
        <Image source={item} style={{ width: tileSize, height: tileSize, borderRadius: 10 }} contentFit="cover" />
      )}
    />
  );
}
