// src/API/movimientos.API.js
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

// ✅ Servicio Movimientos
const MovimientosService = {
  // Obtener movimientos con filtros, búsqueda y paginación
  getAll: async (params = {}) => {
    // params puede ser: { search, page, limit, sort, order }
    const { data } = await api.get("/movimientos", { params });
    return data;
  },

  // Obtener movimiento por ID
  getById: async (id) => {
    const { data } = await api.get(`/movimientos/${id}`);
    return data;
  },

  // Crear movimiento
  create: async (body) => {
    const { data } = await api.post("/movimientos", body);
    return data;
  },

  // Actualizar movimiento
  update: async (id, body) => {
    const { data } = await api.put(`/movimientos/${id}`, body);
    return data;
  },

  // Eliminar movimiento
  delete: async (id) => {
    const { data } = await api.delete(`/movimientos/${id}`);
    return data;
  },
};

export default MovimientosService;
