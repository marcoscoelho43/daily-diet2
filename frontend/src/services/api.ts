import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3333",
});

// Interceptador que adiciona o ID do usuário logado
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem("usuarioId");
  if (userId) {
    config.headers["x-user-id"] = userId;
  }
  return config;
}); 
