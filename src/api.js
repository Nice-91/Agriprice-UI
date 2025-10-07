import axios from "axios";

// 1️⃣ Base Axios instance
export const api = axios.create({
  baseURL: "https://agriprice-backend.onrender.com/api", // use deployed backend
  headers: {
    "Content-Type": "application/json",
  },
});

// 2️⃣ Attach token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token") || localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 3️⃣ Handle unauthorized globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized – redirecting to login");
      window.location.href = "/"; // optional: force logout
    }
    return Promise.reject(error);
  }
);
