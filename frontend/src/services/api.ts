import axios from 'axios';

// Use environment variable VITE_API_BASE_URL if provided, otherwise default based on PROD/MODE
const isProdOrPreview = (import.meta as any).env?.PROD || (import.meta as any).env?.MODE === 'production' || (import.meta as any).env?.MODE === 'preview';
const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || (isProdOrPreview ? 'https://jandrishti-ai-api.onrender.com/api' : 'http://127.0.0.1:8000/api');

export const apiClient = {
  async getKPIs() {
    try {
      const res = await axios.get(`${API_BASE}/kpis`);
      return res.data;
    } catch (e) {
      console.error("API Error (getKPIs):", e);
      throw new Error("Unable to connect to JanDrishti AI Intelligence Backend.");
    }
  },

  async getGrievances(params = {}) {
    try {
      const res = await axios.get(`${API_BASE}/grievances`, { params });
      return res.data;
    } catch (e) {
      console.error("API Error (getGrievances):", e);
      throw new Error("Unable to load grievances from backend API.");
    }
  },

  async getClusters() {
    try {
      const res = await axios.get(`${API_BASE}/clusters`);
      return res.data;
    } catch (e) {
      console.error("API Error (getClusters):", e);
      throw new Error("Unable to load root-cause clusters.");
    }
  },

  async getInterventions() {
    try {
      const res = await axios.get(`${API_BASE}/interventions`);
      return res.data;
    } catch (e) {
      console.error("API Error (getInterventions):", e);
      throw new Error("Unable to load preventive interventions.");
    }
  },

  async askAssistant(query) {
    try {
      const res = await axios.post(`${API_BASE}/assistant`, { query });
      return res.data;
    } catch (e) {
      console.error("API Error (askAssistant):", e);
      return {
        answer: "Backend service currently unavailable. Please verify API connectivity.",
        metrics: {},
        disclaimer: "Synthetic demonstration offline mode."
      };
    }
  }
};
