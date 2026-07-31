const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

export const marketplaceSettingsApi = {
  getSettings: async () => {
    const response = await fetch(`${API_URL}/marketplace-settings`, {
      method: 'GET',
      headers: getHeaders()
    });
    return response.json();
  },

  updateSettings: async (settingsData) => {
    const response = await fetch(`${API_URL}/marketplace-settings`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(settingsData)
    });
    return response.json();
  }
};
