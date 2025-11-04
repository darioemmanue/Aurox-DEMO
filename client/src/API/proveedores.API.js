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
const ProveedorService = {
  getAll: async (params = {}) => {
    const { data } = await api.get("/proveedores", { params });
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/proveedores/${id}`);
    return data;
  },
  create: async (body) => {
    const { data } = await api.post("/proveedores", body);
    return data;
  },
  update: async (id, body) => {
    const { data } = await api.put(`/proveedores/${id}`, body);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/proveedores/${id}`);
    return data;
  },
};

export default ProveedorService;
