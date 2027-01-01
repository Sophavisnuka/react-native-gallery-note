import { StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <View style={styles.searchBox}>
        <TextInput 
          placeholder="Search"
        />
      </View>
      {/* <Text>Hello World</Text> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 0
    // justifyContent: "center",
    // flexDirection: "row",
    // alignItems: "center",
    // color: "white",
  },
  searchBox: {
    borderRadius: 12,
    backgroundColor: "#F2F2F2",
    paddingLeft: 10,
  }
});
