import { Tabs } from "expo-router";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image, Pressable, Text, View } from "react-native";
import { colors } from "@/theme/colors";

function HeaderTitle() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8}}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Moments</Text>
      <View style={{ flexDirection: "row", gap: 20 }}>
        <Pressable onPress={() => console.log("search")} hitSlop={8} accessibilityRole="button" accessibilityLabel="Search">
          <FontAwesome name="search" size={22} color={colors.black} />
        </Pressable>
        <Pressable onPress={() => console.log("heart")} hitSlop={8} accessibilityRole="button" accessibilityLabel="Favorites">
          <FontAwesome name="heart-o" size={22} color={colors.black} />
        </Pressable>
      </View>
    </View>
  );
}

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerTitle: () => <HeaderTitle />,
        headerTitleContainerStyle: {width: "100%"},
        tabBarActiveTintColor: colors.black,
        tabBarInactiveTintColor: colors.gray,
        tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.divider },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: colors.white },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="gallery"
        options={{
          title: "Gallery",
          headerShown: false, // the screen has its own title
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "grid" : "grid-outline"} size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="post"
        options={{
          title: "Create",
          headerShown: false,
          tabBarStyle: { display: "none" }, // full screen, closed with the X button
          tabBarIcon: () => (
            <View style={{ width: 40, height: 26, borderRadius: 13, backgroundColor: colors.black, alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="add" size={20} color={colors.white} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="draft"
        options={{
          title: "Drafts",
          headerShown: false, // the screen has its own title
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "albums" : "albums-outline"} size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false, // the cover photo goes to the top of the screen
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} size={22} color={color as string} />
          ),
        }}
      />
    </Tabs>
  )
}
