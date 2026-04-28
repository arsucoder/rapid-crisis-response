import axios from "axios";

const apiHost = window.location.hostname === "127.0.0.1" ? "127.0.0.1" : "localhost";

const api = axios.create({
  baseURL: `http://${apiHost}:5000/api`,
});

api.interceptors.request.use((config) => {
  const storedAuth = localStorage.getItem("auth");

  if (storedAuth) {
    const { token } = JSON.parse(storedAuth);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default api;
