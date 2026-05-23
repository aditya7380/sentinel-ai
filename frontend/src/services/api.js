import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000',
});

export const analyzeErrorWithAI = async (errorText) => {
  try {
    const response = await API.post('/analyze', { error: errorText });
    return response.data;
  } catch (error) {
    console.error("Connection to backend failed:", error);
    throw error;
  }
};

export const fetchIncidentHistory = async () => {
  try {
    const response = await API.get('/incidents');
    return response.data;
  } catch (error) {
    console.error("Failed to fetch incident history:", error);
    throw error;
  }
};