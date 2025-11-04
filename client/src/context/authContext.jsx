// authContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { api, AuthService } from "../API/auth.API";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Inicializamos user desde localStorage (si existe)
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true); // Para saber si estamos cargando el usuario

  // Al montar, validar token y obtener datos del usuario
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await api.get("/auth/me"); // Ruta protegida
          setUser(res.data.user);
        } catch (err) {
          // Si el token no es válido, hacer logout
          logout();
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]);

  const login = async (email, password) => {
    const res = await AuthService.login(email, password);

    // Guardar token y user en estado y localStorage
    setUser({
      id: res.id,
      name: res.name,
      email: res.email,
      rol_id: res.rol_id,
      identification: res.identification,
    });

    setToken(res.token);
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {/* Si estamos cargando usuario, mostrar algo (o null) */}
      {loading ? (
        <div className="flex flex-row gap-2 justify-center items-center h-screen">
          <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce"></div>
          <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.3s]"></div>
          <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.5s]"></div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
