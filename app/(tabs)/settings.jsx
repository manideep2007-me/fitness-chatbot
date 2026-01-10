import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Settings() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.option}>
        <Text style={styles.optionText}>Theme</Text>
        <Text style={styles.optionValue}>Dark</Text>
      </View>

      <View style={styles.option}>
        <Text style={styles.optionText}>Credits</Text>
        <Text style={styles.optionValue}>10</Text>
      </View>

      <View style={styles.option}>
        <Text style={styles.optionText}>App Version</Text>
        <Text style={styles.optionValue}>1.0.0</Text>
      </View>

      <TouchableOpacity style={styles.logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1021",
    padding: 24,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
  },
  option: {
    backgroundColor: "#1A1B3A",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  optionText: {
    color: "#FFFFFF",
    fontSize: 15,
  },
  optionValue: {
    color: "#9CA3AF",
    fontSize: 14,
  },
  logout: {
    marginTop: 40,
    backgroundColor: "#6667AB",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  logoutText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
