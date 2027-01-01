import { Tabs } from "expo-router";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image, Text, View } from "react-native";

function HeaderTitle() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Image
        source={require("../../assets/images/icon.png")}
        style={{ width: 28, height: 28, borderRadius: 6 }}
      />
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Gallery Note</Text>
    </View>
  );
}

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerTitle: () => <HeaderTitle />,
        tabBarActiveTintColor: "#000000",
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: "#ffffff" },
      }}
    >
      <Tabs.Screen 
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color={color as string} />,
        }}
      />
      <Tabs.Screen 
        name="gallery"
        options={{
          title: "Gallery",
          tabBarIcon: ({ color }) => <FontAwesome name="camera" size={24} color={color as string} />,
        }}
      />
      <Tabs.Screen 
        name="post"
        options={{
          title: "Create",
          tabBarIcon: () =><FontAwesome name="plus" size={24} color="blue" />,
        }}
      />
      <Tabs.Screen 
        name="post"
        options={{
          title: "Draft",
          tabBarIcon: ({ color }) =><FontAwesome name="photo" size={24} color={color as string} />,
        }}
      />
      <Tabs.Screen 
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <FontAwesome name="user" size={24} color={color as string} />,
        }}
      />
    </Tabs>
  )
}
