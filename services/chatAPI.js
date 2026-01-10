import { API_BASE_URL } from '../config/api';

export const chatAPI = {
  // Save a single chat message
  sendMessage: async (userEmail, userName, text, sender) => {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail,
          userName,
          text,
          sender,
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error sending chat message:', error);
      throw error;
    }
  },

  // Get all messages for a user
  getMessages: async (userEmail) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/chat/messages?userEmail=${encodeURIComponent(userEmail)}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching chat messages:', error);
      throw error;
    }
  },

  // Get an AI reply using the dedicated chat endpoint
  getAiReply: async (userText, userEmail) => {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/ai-reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userMessage: userText,
          userEmail: userEmail,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to get AI reply');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting AI reply:', error);
      throw error;
    }
  },
};

