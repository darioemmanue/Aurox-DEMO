// src/API/inventario.API.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: { "Content-Type": "application/json" },
});

const InventarioService = {
  getAll: async (params = {}) => {
    const { data } = await api.get("/inventario", { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/inventario/${id}`);
    return data;
  },

  create: async (body) => {
    const { data } = await api.post("/inventario", body);
    return data;
  },

  update: async (id, body) => {
    const { data } = await api.put(`/inventario/${id}`, body);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/inventario/${id}`);
    return data;
  },
};

export default InventarioService;
