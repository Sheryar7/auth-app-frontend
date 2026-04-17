import axios from "axios";

const API = axios.create({
baseURL: import.meta.env.VITE_BASE_URL,
});

// Attach token automatically
API.interceptors.request.use((config) => {
  const token = JSON.parse(localStorage.getItem("auth-storage"))?.state?.token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;