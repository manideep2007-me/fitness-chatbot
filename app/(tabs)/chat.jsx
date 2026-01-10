import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { authAPI } from "../../services/authAPI";
import { chatAPI } from "../../services/chatAPI";
import { fitnessAPI } from "../../services/fitnessAPI";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [userName, setUserName] = useState("User");
  const [userEmail, setUserEmail] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const loadUserAndMessages = async () => {
        try {
          const { name, email } = await authAPI.getStoredUserInfo();
          if (name) setUserName(name);
          if (email) setUserEmail(email);

          if (email) {
            const res = await chatAPI.getMessages(email);
            if (res.success && Array.isArray(res.data)) {
              const history = res.data.map((m) => ({
                id: m._id,
                text: m.text,
                sender: m.sender,
              }));

              if (history.length === 0) {
                setMessages([
                  {
                    id: "1",
                    text: "Hey I'm your fitness companion. How can I help you today?",
                    sender: "ai",
                  },
                ]);
                setShowQuickActions(true);
              } else {
                setMessages(history);
                setShowQuickActions(false);
              }
            } else {
              setMessages([
                {
                  id: "1",
                  text: "Hey I'm your fitness companion. How can I help you today?",
                  sender: "ai",
                },
              ]);
            }
          } else {
            setMessages([
              {
                id: "1",
                text: "Hey I'm your fitness companion. How can I help you today?",
                sender: "ai",
              },
            ]);
          }
        } catch (error) {
          console.error("Error loading user/chat data:", error);
          setMessages([
            {
              id: "1",
              text: "Hey I'm your fitness companion. How can I help you today?",
              sender: "ai",
            },
          ]);
        }
      };

      loadUserAndMessages();
    }, [])
  );

  const sendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      text: message,
      sender: "user",
    };

    // Optimistic UI update
    setMessages((prev) => [...prev, userMessage]);
    const textToSend = message;
    setMessage("");
    setIsLoading(true);

    // Save user message to DB
    try {
      if (userEmail) {
        await chatAPI.sendMessage(userEmail, userName, textToSend, "user");
      }
    } catch (error) {
      console.error("Error saving chat message:", error);
    }

    // Get AI reply and store it
    try {
      const aiRes = await chatAPI.getAiReply(textToSend, userEmail);
      console.log("AI Response:", aiRes);
      
      if (aiRes.success && aiRes.reply) {
        const aiText = aiRes.reply;
        const aiMessage = {
          id: `${Date.now().toString()}-ai`,
          text: aiText,
          sender: "ai",
        };

        // Show AI message in UI
        setMessages((prev) => [...prev, aiMessage]);

        // Save AI message to DB
        if (userEmail) {
          try {
            await chatAPI.sendMessage(userEmail, "AI Coach", aiText, "ai");
          } catch (error) {
            console.error("Error saving AI chat message:", error);
          }
        }
      } else {
        // Fallback message if AI fails
        const fallbackMessage = {
          id: `${Date.now().toString()}-ai`,
          text: "I'm here to help! Could you tell me more about your fitness goals?",
          sender: "ai",
        };
        setMessages((prev) => [...prev, fallbackMessage]);
      }
    } catch (error) {
      console.error("Error getting AI reply:", error);
      // Show error message to user with actual error details
      let errorText = "Sorry, I'm having trouble connecting right now. Please try again in a moment.";
      
      if (error.message) {
        if (error.message.includes("API key")) {
          errorText = "AI service is not configured. Please check backend configuration.";
        } else if (error.message.includes("Failed to fetch") || error.message.includes("NetworkError")) {
          errorText = "Cannot connect to server. Make sure the backend is running on port 3000.";
        } else {
          errorText = `Error: ${error.message}`;
        }
      }
      
      const errorMessage = {
        id: `${Date.now().toString()}-ai`,
        text: errorText,
        sender: "ai",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setShowQuickActions(false);
    }
  };

  const handleQuickAction = async (actionType) => {
    if (isLoading) return;
    setIsLoading(true);
    setShowQuickActions(false);

    let userMessageText = "";
    let apiResponse = null;
    let errorOccurred = false;

    try {
      switch (actionType) {
        case "workout-plan":
          userMessageText = "Get my workout plan";
          apiResponse = await fitnessAPI.getWorkoutPlan(
            "intermediate",
            "build muscle",
            4,
            "bodyweight"
          );
          break;
        case "nutrition-advice":
          userMessageText = "Get nutrition advice";
          apiResponse = await fitnessAPI.getNutritionAdvice(
            "build muscle",
            "none",
            3,
            "maintenance"
          );
          break;
        case "exercise-form":
          userMessageText = "Get exercise form tips";
          apiResponse = await fitnessAPI.getExerciseFormCorrection(
            "push-ups",
            ""
          );
          break;
        case "motivation":
          userMessageText = "Get motivation tips";
          apiResponse = await fitnessAPI.getMotivationTips("", "");
          break;
        case "fitness-assessment":
          userMessageText = "Get fitness assessment";
          apiResponse = await fitnessAPI.getFitnessAssessment(
            25,
            70,
            175,
            "moderate",
            "none"
          );
          break;
        default:
          return;
      }

      // Add user message
      const userMessage = {
        id: Date.now().toString(),
        text: userMessageText,
        sender: "user",
      };
      setMessages((prev) => [...prev, userMessage]);

      // Save user message to DB
      if (userEmail) {
        try {
          await chatAPI.sendMessage(userEmail, userName, userMessageText, "user");
        } catch (error) {
          console.error("Error saving message:", error);
        }
      }

      // Process API response
      if (apiResponse && apiResponse.success) {
        let responseText = "";
        if (apiResponse.workoutPlan) responseText = apiResponse.workoutPlan;
        else if (apiResponse.nutritionAdvice) responseText = apiResponse.nutritionAdvice;
        else if (apiResponse.formCorrection) responseText = apiResponse.formCorrection;
        else if (apiResponse.motivationTips) responseText = apiResponse.motivationTips;
        else if (apiResponse.fitnessAssessment) responseText = apiResponse.fitnessAssessment;

        if (responseText) {
          const aiMessage = {
            id: `${Date.now().toString()}-ai`,
            text: responseText,
            sender: "ai",
          };
          setMessages((prev) => [...prev, aiMessage]);

          // Save AI message to DB
          if (userEmail) {
            try {
              await chatAPI.sendMessage(userEmail, "AI Coach", responseText, "ai");
            } catch (error) {
              console.error("Error saving AI message:", error);
            }
          }
        }
      } else {
        errorOccurred = true;
      }
    } catch (error) {
      console.error(`Error with ${actionType}:`, error);
      errorOccurred = true;
    }

    if (errorOccurred) {
      const errorMessage = {
        id: `${Date.now().toString()}-ai`,
        text: "Sorry, I couldn't process that request. Please try again.",
        sender: "ai",
      };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat with Your AI Coach</Text>
        <Text style={styles.headerSubtitle}>Hello, {userName}!</Text>
      </View>

      {/* Quick Actions - Show when user first opens chat */}
      {showQuickActions && userEmail && (
        <View style={styles.quickActionsContainer}>
          <Text style={styles.quickActionsTitle}>How can I help?</Text>
          <TouchableOpacity
            style={styles.quickActionBubble}
            onPress={() => handleQuickAction("workout-plan")}
            disabled={isLoading}
          >
            <Text style={styles.quickActionBubbleText}>Create a workout plan for me</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionBubble}
            onPress={() => handleQuickAction("nutrition-advice")}
            disabled={isLoading}
          >
            <Text style={styles.quickActionBubbleText}>Give me nutrition advice</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionBubble}
            onPress={() => handleQuickAction("exercise-form")}
            disabled={isLoading}
          >
            <Text style={styles.quickActionBubbleText}>Show me proper exercise form</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionBubble}
            onPress={() => handleQuickAction("motivation")}
            disabled={isLoading}
          >
            <Text style={styles.quickActionBubbleText}>Motivate me to stay consistent</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionBubble}
            onPress={() => handleQuickAction("fitness-assessment")}
            disabled={isLoading}
          >
            <Text style={styles.quickActionBubbleText}>Assess my fitness level</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Messages */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.sender === "user"
                ? styles.userBubble
                : styles.aiBubble,
            ]}
          >
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
      />

      {/* Input Bar */}
      <View style={styles.inputBar}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Ask about workouts, motivation..."
          placeholderTextColor="#9CA3AF"
          style={styles.input}
        />
        <TouchableOpacity
          onPress={sendMessage}
          style={[styles.sendButton, isLoading && styles.sendButtonDisabled]}
          disabled={isLoading}
        >
          <Ionicons
            name={isLoading ? "hourglass" : "send"}
            size={20}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1021",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: "#0F1021",
    borderBottomWidth: 1,
    borderBottomColor: "#1A1B3A",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  headerSubtitle: {
    color: "#9CA3AF",
    fontSize: 14,
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 14,
    marginBottom: 12,
  },
  userBubble: {
    backgroundColor: "#6667AB", // Very Peri
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: "#1A1B3A",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 20,
  },
  inputBar: {
    flexDirection: "row",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#1A1B3A",
    backgroundColor: "#0F1021",
  },
  input: {
    flex: 1,
    backgroundColor: "#1A1B3A",
    color: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: "#6667AB",
    borderRadius: 20,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  quickActionsContainer: {
    padding: 20,
    alignItems: "center",
  },
  quickActionsTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  quickActionBubble: {
    backgroundColor: "#6667AB",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 12,
    width: "90%",
    alignSelf: "center",
  },
  quickActionBubbleText: {
    color: "#FFFFFF",
    fontSize: 15,
    textAlign: "center",
  },
});
