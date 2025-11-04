import React, { useState } from "react";
import { useAuth } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/loaders/loader"; // Ajusta la ruta
import "../../css/loginCard.css";

export default function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Simular un retraso para que se vea el loader
      await new Promise((resolve) => setTimeout(resolve, 1500));

      await login(email, password);

      const userRole = JSON.parse(localStorage.getItem("user"))?.rol_id;
      switch (userRole) {
        case 1:
          navigate("/admin");
          break;
        case 2:
          navigate("/ventas");
          break;
        case 3:
          navigate("/");
          break;
        default:
          navigate("/");
      }
    } catch (err) {
      const errorData = err.response?.data;
      const errorMessage =
        errorData?.message || "Error de credenciales o de servidor.";
      setError(errorMessage);
      console.error("Error durante el login:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center mt-10">
      {loading ? (
        <div className="mt-30 absolute inset-0 flex flex-col items-center justify-center bg-black/50 z-50">
          <Loader />
        </div>
      ) : (
        // Formulario de login
        <form className="form z-10" onSubmit={handleSubmit}>
          <input
            placeholder="Ingresa tu email"
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            placeholder="Contraseña"
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
          >
            Iniciar Sesión
          </button>
          {error && (
            <p className="text-red-400 text-center mb-4 p-2 bg-red-900/50 rounded-lg border border-red-700">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
