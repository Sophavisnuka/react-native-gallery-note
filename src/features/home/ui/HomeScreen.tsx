import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PostCard } from "@/features/home/components/PostCard";
import { styles } from "@/features/home/styles/home.styles";
import { useHome } from "@/features/home/hooks/useHome";

export function HomeScreen() {
  const { user, posts, liked, toggleLike } = useHome();

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PostCard
            avatar={user.avatar}
            name={user.name}
            subtitle={user.location}
            images={item.images ?? [item.image]}
            caption={item.caption}
            liked={!!liked[item.id]}
            onToggleLike={() => toggleLike(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}
