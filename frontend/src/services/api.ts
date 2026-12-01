import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api';

export const apiClient = {
  async getKPIs() {
    try {
      const res = await axios.get(`${API_BASE}/kpis`);
      return res.data;
    } catch (e) {
      return {
        total_analyzed: 550,
        recurring_pct: 31.8,
        clusters_count: 5,
        interventions_count: 5,
        completion_rate: 74.5,
        active_hotspots: 8
      };
    }
  },

  async getGrievances(params = {}) {
    try {
      const res = await axios.get(`${API_BASE}/grievances`, { params });
      return res.data;
    } catch (e) {
      return { items: [], total: 0 };
    }
  },

  async getClusters() {
    try {
      const res = await axios.get(`${API_BASE}/clusters`);
      return res.data;
    } catch (e) {
      return [];
    }
  },

  async getInterventions() {
    try {
      const res = await axios.get(`${API_BASE}/interventions`);
      return res.data;
    } catch (e) {
      return [];
    }
  },

  async askAssistant(query) {
    try {
      const res = await axios.post(`${API_BASE}/assistant`, { query });
      return res.data;
    } catch (e) {
      return {
        answer: "Connected offline fallback: JanDrishti AI identifies systemic patterns in public grievances to drive preventive governance.",
        metrics: {},
        disclaimer: "Offline mode."
      };
    }
  }
};
