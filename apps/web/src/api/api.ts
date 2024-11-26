import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: `${import.meta.env.VITE_CUSTOMER_API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to add the token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // Assuming you're storing the token in localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
