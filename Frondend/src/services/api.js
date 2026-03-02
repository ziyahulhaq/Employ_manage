import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const resolveImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;

  const fileBase = import.meta.env.VITE_FILE_BASE_URL || "http://127.0.0.1:4000";
  return `${fileBase}${path}`;
};

export default api;
