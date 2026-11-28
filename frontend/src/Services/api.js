import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api/",
});

// Send the login token with every request
api.interceptors.request.use((config) => {
  try {
    const saved = JSON.parse(localStorage.getItem("crave_user"));
    if (saved?.token) config.headers.Authorization = `Token ${saved.token}`;
  } catch {
    /* not logged in */
  }
  return config;
});

export const getFoods = () => api.get("foods/");
export const getFood = (id) => api.get(`foods/${id}/`);
export const addFood = (data) => api.post("foods/", data);
export const updateFood = (id, data) => api.put(`foods/${id}/`, data);
export const deleteFood = (id) => api.delete(`foods/${id}/`);
export const signupUser = (data) => api.post("signup/", data);
export const loginUser = (data) => api.post("login/", data);

export default api;