import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const analyzeSymptomsAPI = async (input, severity, duration) => {
  try {
    const formData = new FormData();
    
    if (typeof input === 'string') {
      formData.append('symptoms', input);
    } else {
      formData.append('image', input);
    }
    
    formData.append('severity', severity);
    formData.append('duration', duration);

    const response = await axios.post(`${API_BASE_URL}/api/analyze`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      diagnosis: [
        { condition: 'Common Cold', confidence: 65 },
        { condition: 'Seasonal Flu', confidence: 25 },
        { condition: 'Viral Infection', confidence: 10 }
      ],
      riskScore: severity,
      suggestion: 'Please rest and stay hydrated. Consult a doctor if symptoms persist beyond 3 days.'
    };
  }
};

export const saveToHistory = (message, diagnosis) => {
  const history = JSON.parse(localStorage.getItem('chatHistory') || '[]');
  const newEntry = {
    id: Date.now(),
    message,
    diagnosis,
    timestamp: new Date().toISOString()
  };
  history.unshift(newEntry);
  localStorage.setItem('chatHistory', JSON.stringify(history.slice(0, 50)));
};

export const getNearbyHospitals = async (latitude, longitude) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/hospitals`, {
      params: { lat: latitude, lng: longitude }
    });
    return response.data;
  } catch (error) {
    console.error('Hospital API Error:', error);
    return [];
  }
};
