import api from './api';

const meetingService = {
  getMeetings: async (params = {}) => {
    const response = await api.get('/meetings/', { params });
    return response.data;
  },

  getMeeting: async (id) => {
    const response = await api.get(`/meetings/${id}/`);
    return response.data;
  },

  uploadMeeting: async (formData) => {
    // formData should contain 'name', 'input_type', and 'audio_file' or 'transcript'
    const response = await api.post('/meetings/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getMeetingStatus: async (id) => {
    const response = await api.get(`/meetings/${id}/status/`);
    return response.data;
  },

  deleteMeeting: async (id) => {
    const response = await api.delete(`/meetings/${id}/`);
    return response.data;
  },

  getAnalytics: async () => {
    // This endpoint might need to be created on the backend
    const response = await api.get('/meetings/analytics/');
    return response.data;
  },

  getActionItems: async () => {
    const response = await api.get('/meetings/action-items/');
    return response.data;
  },

  getDecisions: async () => {
    const response = await api.get('/meetings/decisions/');
    return response.data;
  },

  exportPDF: async (id) => {
    const response = await api.get(`/export/meeting/${id}/pdf/`, {
      responseType: 'blob'
    });
    return response.data;
  },

  exportCSV: async (id) => {
    // Assuming CSV endpoint exists or will exist.
    const response = await api.get(`/export/meeting/${id}/csv/`, {
      responseType: 'blob'
    });
    return response.data;
  }
};

export default meetingService;
