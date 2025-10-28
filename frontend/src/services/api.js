import axios from 'axios';

// Use environment variable for API URL, fallback to localhost for development
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const hintAPI = {
  /**
   * Request a hint for a problem
   * @param {Object} data - Request data
   * @param {number} data.user_id - User ID
   * @param {number} data.problem_id - Problem ID
   * @param {string} data.user_code - User's code
   * @param {Object} data.problem_data - Problem data (title, description)
   * @returns {Promise} API response
   */
  requestHint: async (data) => {
    try {
      const response = await api.post('/hints/request_hint/', data);
      return response.data;
    } catch (error) {
      console.error('Error requesting hint:', error);
      throw error;
    }
  },

  /**
   * Check if auto-trigger hint should be shown
   * @param {Object} data - Request data
   * @param {number} data.user_id - User ID
   * @param {number} data.problem_id - Problem ID
   * @param {string} data.user_code - User's code
   * @returns {Promise} API response
   */
  checkAutoTrigger: async (data) => {
    try {
      const response = await api.post('/hints/check_auto_trigger/', data);
      return response.data;
    } catch (error) {
      console.error('Error checking auto-trigger:', error);
      throw error;
    }
  },
};

export default api;

