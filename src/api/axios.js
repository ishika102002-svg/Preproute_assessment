import axios from "axios";

const API = axios.create({
  baseURL: "/api",
});

// REQUEST INTERCEPTOR
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// RESPONSE INTERCEPTOR
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");

      // ❌ DO NOT USE THIS IN REACT SPA
      // window.location.href = "/";

      // Just reject error instead
    }

    return Promise.reject(error);
  }
);

export default API;