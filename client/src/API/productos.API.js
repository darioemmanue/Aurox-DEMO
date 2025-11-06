import axios from "axios";

// ✅ URL base
const API_URL = "http://localhost:3000/api";

// ✅ Crear instancia Axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Servicio de Productos
const ProductService = {
  getAll: async (params = {}) => {
    const { data } = await api.get("/products", { params });
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
  create: async (body) => {
    const { data } = await api.post("/products", body);
    return data;
  },
  update: async (id, body) => {
    const { data } = await api.put(`/products/${id}`, body);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/productos/${id}`);
    return data;
  },
};

export default ProductService;
