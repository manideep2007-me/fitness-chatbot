import { API_BASE_URL } from '../config/api';

export const fitnessAPI = {
  // Get workout plan
  getWorkoutPlan: async (fitnessLevel, goal, daysPerWeek, equipment) => {
    try {
      const response = await fetch(`${API_BASE_URL}/fitness/workout-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fitnessLevel,
          goal,
          daysPerWeek: daysPerWeek || 4,
          equipment: equipment || 'bodyweight only',
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting workout plan:', error);
      throw error;
    }
  },

  // Get nutrition advice
  getNutritionAdvice: async (goal, dietaryRestrictions, mealsPerDay, calories) => {
    try {
      const response = await fetch(`${API_BASE_URL}/fitness/nutrition-advice`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          goal,
          dietaryRestrictions: dietaryRestrictions || 'none',
          mealsPerDay: mealsPerDay || 3,
          calories: calories || 'maintenance',
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting nutrition advice:', error);
      throw error;
    }
  },

  // Get exercise form correction
  getExerciseFormCorrection: async (exerciseName, description) => {
    try {
      const response = await fetch(`${API_BASE_URL}/fitness/exercise-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          exerciseName,
          description: description || '',
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting exercise form correction:', error);
      throw error;
    }
  },

  // Get motivation tips
  getMotivationTips: async (challenge, fitnessJourney) => {
    try {
      const response = await fetch(`${API_BASE_URL}/fitness/motivation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          challenge: challenge || '',
          fitnessJourney: fitnessJourney || '',
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting motivation tips:', error);
      throw error;
    }
  },

  // Get fitness assessment
  getFitnessAssessment: async (age, weight, height, currentActivity, injuries) => {
    try {
      const response = await fetch(`${API_BASE_URL}/fitness/fitness-assessment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          age,
          weight,
          height,
          currentActivity: currentActivity || 'sedentary',
          injuries: injuries || 'none',
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting fitness assessment:', error);
      throw error;
    }
  },
};
