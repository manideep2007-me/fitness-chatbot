import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { authAPI } from "../../services/authAPI";

export default function Profile() {
  const router = useRouter();
  const [userName, setUserName] = useState("User");
  const [userEmail, setUserEmail] = useState("user@email.com");

  useFocusEffect(
    useCallback(() => {
      const loadUserInfo = async () => {
        try {
          const { name, email } = await authAPI.getStoredUserInfo();
          if (name) setUserName(name);
          if (email) setUserEmail(email);
        } catch (error) {
          console.error("Error loading user info:", error);
        }
      };

      loadUserInfo();
    }, [])
  );

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      router.replace("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const getInitial = () => {
    return userName ? userName.charAt(0).toUpperCase() : "U";
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{getInitial()}</Text>
      </View>

      <Text style={styles.name}>{userName}</Text>
      <Text style={styles.email}>{userEmail}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Personality</Text>
        <Text style={styles.value}>Encouragement Seeker</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>App Usage</Text>
        <Text style={styles.value}>New User</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1021",
    alignItems: "center",
    paddingTop: 60,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#6667AB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
  },
  name: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  email: {
    color: "#9CA3AF",
    marginBottom: 32,
  },
  card: {
    width: "90%",
    backgroundColor: "#1A1B3A",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  label: {
    color: "#9CA3AF",
    fontSize: 13,
    marginBottom: 4,
  },
  value: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  logoutButton: {
    backgroundColor: "#EF4444",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginTop: 32,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
