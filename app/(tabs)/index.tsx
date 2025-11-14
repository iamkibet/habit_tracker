import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.view}>
      <Text>Home Pagee</Text>
      <Link style={styles.navButton} href="/login">
        Login
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  navButton: {
    width: 100,
    height: 50,
    backgroundColor: "coral",
    borderRadius: 8,
    justifyContent: "center",
    textAlign: "center",
    marginTop: 20,
    color: "white",
  },
});
