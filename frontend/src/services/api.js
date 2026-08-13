import axios from "axios";

// One shared Axios instance so we don't repeat the base URL and headers
// setup in every component.
const api = axios.create({
  baseURL: "http://localhost:5000",
});

// Attach the JWT token automatically whenever we have one, so protected
// routes always get authenticated without extra code at the call site.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("notenest_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Give components a consistent, friendly error message to display,
// instead of parsing Axios errors everywhere they're used.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      "Something went wrong. Please check your connection and try again.";
    return Promise.reject(new Error(message));
  }
);

export default api;
