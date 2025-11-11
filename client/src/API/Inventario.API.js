// src/API/inventario.API.js
import axios from "axios";

// ✅ URL base
const API_URL = "http://localhost:3000/api";

// ✅ Instancia Axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Servicio Inventario
const InventarioService = {
  // Obtener inventario con filtros y búsqueda
  getAll: async (params = {}) => {
    // params puede ser: { search, page, limit, sort, order }
    const { data } = await api.get("/inventario", { params });
    return data;
  },

  // Obtener inventario por ID
  getById: async (id) => {
    const { data } = await api.get(`/inventario/${id}`);
    return data;
  },

  // Crear inventario
  create: async (body) => {
    const { data } = await api.post("/inventario", body);
    return data;
  },

  // Actualizar inventario
  update: async (id, body) => {
    const { data } = await api.put(`/inventario/${id}`, body);
    return data;
  },

  // Eliminar inventario
  delete: async (id) => {
    const { data } = await api.delete(`/inventario/${id}`);
    return data;
  },
};

export default InventarioService;
