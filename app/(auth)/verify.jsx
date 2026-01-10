import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function Verify() {
  const router = useRouter();

  useEffect(() => {
    // TEMP LOGIC (later backend token check)
    const timer = setTimeout(() => {
      router.replace("/login"); // later: /home if logged in
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#6667AB" />
      <Text style={styles.text}>Checking your session…</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1021",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    marginTop: 16,
    color: "#FFFFFF",
    fontSize: 14,
  },
});
