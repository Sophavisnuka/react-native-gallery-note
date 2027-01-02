import Ionicons from "@expo/vector-icons/Ionicons";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import { Alert, Linking, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "@/features/post/styles/post.styles";
import { SourceTabs } from "@/features/post/components/SourceTabs";
import type { PostState } from "@/features/post/hooks/usePost";
import { colors } from "@/theme/colors";

export function CameraStep({ post }: { post: PostState }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("back");
  const [flash, setFlash] = useState(false);
  const [ready, setReady] = useState(false);
  const camera = useRef<CameraView>(null);
  const taking = useRef(false);
  const focused = useIsFocused();
  const insets = useSafeAreaInsets();
  const thumbnail = post.selected.at(-1) ?? post.captured[0];

  const takePhoto = async () => {
    if (!ready || taking.current) return;
    taking.current = true;
    try {
      const photo = await camera.current?.takePictureAsync({ quality: 0.8 });
      if (photo) post.addCaptured(photo.uri);
    } catch (error) {
      console.warn("Could not take the photo", error);
      Alert.alert("Camera", "Could not take the photo. Try again.");
    } finally {
      taking.current = false;
    }
  };

  return (
    <View style={[styles.cameraScreen, { paddingTop: insets.top }]}>
      {focused && <StatusBar style="light" />}
      <View style={styles.header}>
        <Pressable onPress={post.close} hitSlop={12} accessibilityRole="button" accessibilityLabel="Close">
          <Ionicons name="close" size={24} color={colors.white} />
        </Pressable>
        <Pressable
          onPress={() => setFlash(!flash)}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={flash ? "Turn flash off" : "Turn flash on"}
        >
          <Ionicons name={flash ? "flash" : "flash-outline"} size={22} color={colors.white} />
        </Pressable>
      </View>

      <View style={styles.viewfinder}>
        {permission?.granted ? (
          // Only one camera preview can run at a time, so it is removed when the tab is left.
          focused && (
            <CameraView
              ref={camera}
              style={styles.fill}
              facing={facing}
              flash={flash ? "on" : "off"}
              onCameraReady={() => setReady(true)}
            />
          )
        ) : permission ? (
          <Pressable
            style={styles.notice}
            onPress={() => (permission.canAskAgain ? requestPermission() : Linking.openSettings())}
            accessibilityRole="button"
          >
            <Text style={[styles.noticeText, { color: colors.white }]}>
              Allow camera access to take photos. Tap to allow.
            </Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.controls}>
        <Pressable
          style={styles.thumbnail}
          onPress={() => post.setStep("library")}
          accessibilityRole="button"
          accessibilityLabel="Open library"
        >
          {thumbnail && <Image source={{ uri: thumbnail }} style={styles.fill} contentFit="cover" />}
        </Pressable>
        <Pressable style={styles.shutter} onPress={takePhoto} accessibilityRole="button" accessibilityLabel="Take photo">
          <View style={styles.shutterInner} />
        </Pressable>
        <Pressable
          style={styles.flip}
          onPress={() => setFacing(facing === "back" ? "front" : "back")}
          accessibilityRole="button"
          accessibilityLabel="Flip camera"
        >
          <Ionicons name="camera-reverse-outline" size={26} color={colors.white} />
        </Pressable>
      </View>

      <SourceTabs active="camera" onChange={post.setStep} />
    </View>
  );
}
