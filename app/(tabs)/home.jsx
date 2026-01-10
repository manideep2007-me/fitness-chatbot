import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { authAPI } from "../../services/authAPI";

export default function Home() {
  const router = useRouter();
  const [userName, setUserName] = useState("User");

  useFocusEffect(
    useCallback(() => {
      const loadUserName = async () => {
        try {
          const { name } = await authAPI.getStoredUserInfo();
          if (name) {
            setUserName(name);
          }
        } catch (error) {
          console.error("Error loading user name:", error);
        }
      };

      loadUserName();
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.greeting}>Hey {userName}!</Text>
      <Text style={styles.subGreeting}>
        Let’s move one step closer to your best self today.
      </Text>

      {/* Highlight Card */}
      <View style={styles.highlightCard}>
        <Text style={styles.cardTitle}>Today’s Reminder</Text>
        <Text style={styles.cardText}>
          Consistency is more powerful than motivation.  
          Even 10 minutes counts.
        </Text>
      </View>

      {/* Action Buttons */}
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/chat")}
      >
        <Text style={styles.primaryButtonText}>Start Chat</Text>
      </TouchableOpacity>

      <View style={styles.secondaryRow}>
        <View style={styles.smallCard}>
          <Text style={styles.smallTitle}>Personality</Text>
          <Text style={styles.smallValue}>Encouragement Seeker</Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.smallTitle}>Streak</Text>
          <Text style={styles.smallValue}>Day 1 🔥</Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1021",
    padding: 24,
  },
  greeting: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 16,
  },
  subGreeting: {
    color: "#9CA3AF",
    fontSize: 15,
    marginTop: 6,
    marginBottom: 32,
  },
  highlightCard: {
    backgroundColor: "#1A1B3A",
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
  },
  cardTitle: {
    color: "#6667AB", // Very Peri
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  cardText: {
    color: "#FFFFFF",
    fontSize: 15,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: "#6667AB",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 28,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  smallCard: {
    backgroundColor: "#1A1B3A",
    width: "48%",
    borderRadius: 14,
    padding: 16,
  },
  smallTitle: {
    color: "#9CA3AF",
    fontSize: 13,
    marginBottom: 6,
  },
  smallValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});
