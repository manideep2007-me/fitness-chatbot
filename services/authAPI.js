import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config/api';

export const authAPI = {
  // Register user
  register: async (name, email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      // Check if response is OK
      if (!response.ok) {
        // Try to parse error as JSON, fallback to text
        let errorData;
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          errorData = await response.json();
        } else {
          const text = await response.text();
          errorData = { message: text || `HTTP error! status: ${response.status}` };
        }
        return { success: false, ...errorData };
      }

      // Parse successful response
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        return data;
      } else {
        // If response is not JSON, treat as success message
        const text = await response.text();
        return { success: true, message: text };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        message: error.message || 'Network error. Please check your connection.' 
      };
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      // Check if response is OK
      if (!response.ok) {
        // Try to parse error as JSON, fallback to text
        let errorData;
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          errorData = await response.json();
        } else {
          const text = await response.text();
          errorData = { message: text || `HTTP error! status: ${response.status}` };
        }
        return { success: false, ...errorData };
      }

      // Parse successful response
      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        return { 
          success: false, 
          message: 'Invalid response from server' 
        };
      }
      
      if (data.Token) {
        // Store token and user data
        await AsyncStorage.setItem('authToken', data.Token);
        await AsyncStorage.setItem('userEmail', email);
        
        return {
          success: true,
          token: data.Token,
          email: email,
          message: data.mesaage,
        };
      }
      
      return {
        success: false,
        message: data.message || 'Login failed',
      };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Get user info by token
  getUserInfo: async (token) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/user`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch user info');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching user info:', error);
      throw error;
    }
  },

  // Logout user
  logout: async () => {
    try {
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userEmail');
      await AsyncStorage.removeItem('userName');
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },

  // Get stored auth token
  getStoredToken: async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      return token;
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  },

  // Get stored user info
  getStoredUserInfo: async () => {
    try {
      const email = await AsyncStorage.getItem('userEmail');
      const name = await AsyncStorage.getItem('userName');
      return { email, name };
    } catch (error) {
      console.error('Error getting user info:', error);
      return { email: null, name: null };
    }
  },

  // Store user name after login
  storeUserName: async (name) => {
    try {
      await AsyncStorage.setItem('userName', name);
    } catch (error) {
      console.error('Error storing user name:', error);
    }
  },
};
