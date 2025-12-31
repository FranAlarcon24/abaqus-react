import axios from "axios";

// Use Vite env var for backend base URL, fallback to localhost
const rawBase = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
// Ensure base ends with /api to match Django routes
const baseURL = rawBase.endsWith("/api") ? rawBase : `${rawBase}/api`;

// Only send credentials if explicitly requested via env (defaults to false)
const withCreds = String(import.meta.env.VITE_WITH_CREDENTIALS || "false").toLowerCase() === "true";

const apiClient = axios.create({
  baseURL,
  withCredentials: withCreds,
});

apiClient.interceptors.request.use((config) => {
  const raw = (localStorage.getItem("token") || "").trim();
  if (raw) {
    // Accept tokens either with or without scheme
    const hasScheme = /^Bearer\s+/i.test(raw) || /^Token\s+/i.test(raw);
    const value = hasScheme ? raw : `Bearer ${raw}`;
    config.headers.Authorization = value;
  }
  return config;
});

export default apiClient;
