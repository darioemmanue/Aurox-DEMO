// src/API/productos.API.js
import axios from "axios";

// ======================================================
// 🌐 CONFIGURACIÓN GENERAL DE AXIOS
// ======================================================
const API_URL = "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// ======================================================
// 🧩 SERVICIO DE PRODUCTOS
// ======================================================
export const ProductService = {
  // 🔹 Obtener todos los productos (con filtros opcionales)
  getAllProducts: async (params = {}) => {
    try {
      const { data } = await api.get("/products", { params });
      return data;
    } catch (error) {
      console.error("❌ Error al obtener productos:", error);
      throw error;
    }
  },

  // 🔹 Obtener producto por ID
  getProductById: async (id) => {
    try {
      const { data } = await api.get(`/products/${id}`);
      return data;
    } catch (error) {
      console.error(`❌ Error al obtener producto con id ${id}:`, error);
      throw error;
    }
  },

  // 🔹 Crear producto nuevo
  createProduct: async (body) => {
    try {
      const { data } = await api.post("/products", body);
      return data;
    } catch (error) {
      console.error("❌ Error al crear producto:", error);
      throw error;
    }
  },

  // 🔹 Actualizar producto existente
  updateProduct: async (id, body) => {
    try {
      const { data } = await api.put(`/products/${id}`, body);
      return data;
    } catch (error) {
      console.error(`❌ Error al actualizar producto con id ${id}:`, error);
      throw error;
    }
  },

  // 🔹 Eliminar producto
  deleteProduct: async (id) => {
    try {
      const { data } = await api.delete(`/products/${id}`);
      return data;
    } catch (error) {
      console.error(`❌ Error al eliminar producto con id ${id}:`, error);
      throw error;
    }
  },
};
