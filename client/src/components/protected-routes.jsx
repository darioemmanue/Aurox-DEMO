// ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    // No está logueado
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.rol_id)) {
    // Rol no permitido
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
