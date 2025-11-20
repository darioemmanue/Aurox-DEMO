// src/API/lotes.API.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: { "Content-Type": "application/json" },
});

const LotesService = {
  /**
   * Obtener lotes con filtros, paginación y orden
   * params = { search, page, limit, sort, order }
   */
  getAll: async (params = {}) => {
    const { data } = await api.get("/lotes", { params });
    return data;
  },

  /** Obtener un lote por ID */
  getById: async (id) => {
    const { data } = await api.get(`/lotes/${id}`);
    return data;
  },

  /** Crear un nuevo lote */
  create: async (body) => {
    const { data } = await api.post("/lotes", body);
    return data;
  },

  /** Actualizar lote existente */
  update: async (id, body) => {
    const { data } = await api.put(`/lotes/${id}`, body);
    return data;
  },

  /** Eliminar lote */
  delete: async (id) => {
    const { data } = await api.delete(`/lotes/${id}`);
    return data;
  },
};

export default LotesService;
