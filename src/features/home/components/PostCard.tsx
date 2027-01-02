import Ionicons from "@expo/vector-icons/Ionicons";
import { Image, ImageSource } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { PhotoPager } from "@/components/PhotoPager";
import { styles } from "@/features/home/styles/postCard.styles";
import { colors } from "@/theme/colors";

type PostCardProps = {
    avatar: ImageSource | number;
    name: string;
    subtitle: string;
    images: (ImageSource | number)[];
    caption: string;
    liked: boolean;
    onToggleLike: () => void;
};

export function PostCard ({ avatar, name, subtitle, images, caption, liked, onToggleLike}: PostCardProps) {
    return (
        <View style={{ marginBottom: 20 }}>
            <View style={[styles.row, { paddingTop: 0 }]}>
                <View style={styles.profile}>
                    <Image 
                        style={styles.avatar}
                        contentFit="cover"
                        source={avatar}
                    />
                    <View>
                        <Text style={{fontWeight: "bold"}}>{name}</Text>
                        <Text style={{fontSize: 12}}>{subtitle}</Text>
                    </View>
                </View>
                <View>
                <Pressable>
                        <Ionicons name="ellipsis-horizontal" size={22} color={colors.black} />
                    </Pressable>
                </View>
            </View>
            <View>
                <PhotoPager photos={images} aspectRatio={4 / 5} borderRadius={10} />
                    <View style={styles.row}>
                        <Pressable onPress={onToggleLike}>
                            <Ionicons name={liked ? "heart" : "heart-outline"} size={22} color={colors.black} />
                        </Pressable>
                        <Pressable>
                            <Ionicons name="bookmark-outline" size={22} color={colors.black} />
                        </Pressable>
                    </View>
                <Text>{caption}</Text>
            </View>
        </View>
    )
}
