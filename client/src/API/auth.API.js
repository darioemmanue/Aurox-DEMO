import axios from "axios";

// -----------------------------------------------------------
// 1. CONFIGURACIÓN BASE
// -----------------------------------------------------------
const API_URL = "http://localhost:3000/api";

// Crear instancia de Axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para agregar token JWT a peticiones protegidas
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// -----------------------------------------------------------
// 2. SERVICIO DE AUTENTICACIÓN (AuthService)
// Rutas: /api/auth
// -----------------------------------------------------------
const AuthService = {
  /**
   * Registra un nuevo usuario (no guarda token automáticamente)
   */
  register: async ({ name, email, password, identification, rol_id }) => {
    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
        identification,
        rol_id,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Login
   */
  login: async (email, password) => {
    try {
      const response = await api.post("/auth/login", { email, password });
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Logout
   */
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};

// -----------------------------------------------------------
// 3. SERVICIO DE USUARIOS (UserService)
// Rutas: /api/users
// -----------------------------------------------------------
const UserService = {
  /**
   * Obtiene todos los usuarios (requiere token)
   */
  getAllUsers: async () => {
    try {
      const response = await api.get("/users");
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Obtiene un usuario por ID
   */
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Elimina un usuario por ID
   */
  deleteUser: async (userId) => {
    try {
      const response = await api.delete(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // NOTA: Registro de usuario se mantiene en AuthService
  searchUsers: async (q) => {
    const response = await api.get(`/users/search?q=${encodeURIComponent(q)}`);
    return response.data;
  },

  updateUser: async (userId, data) => {
    try {
      const response = await api.put(`/users/${userId}`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// -----------------------------------------------------------
// Exportar servicios
// -----------------------------------------------------------
export { AuthService, UserService, api };
