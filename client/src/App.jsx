import "./css/App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./components/foms/logs/login.jsx";

import PageAdmin from "./pages/admin/principalAdmin.jsx";
import AdminUsersPage from "./pages/admin/users.jsx";
import ProductsAdmin from "./pages/admin/productsAdmin.jsx";
import ProveedoresAdmin from "./pages/admin/proveedoresAdmin.jsx";
import ReportesAdmin from "./pages/admin/reportesAdmin.jsx";
import ConfiguracionAdmin from "./pages/admin/configuracion.jsx";

import VentasPrincipal from "./pages/ventas/Principal.jsx";

import { AuthProvider } from "./context/authContext.jsx";
import ProtectedRoute from "./components/protected-routes.jsx";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* Rutas de Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={[1]}>
                <PageAdmin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={[1]}>
                <AdminUsersPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products"
            element={
              <ProtectedRoute allowedRoles={[1]}>
                <ProductsAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/proveedores"
            element={
              <ProtectedRoute allowedRoles={[1]}>
                <ProveedoresAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/reportes"
            element={
              <ProtectedRoute allowedRoles={[1]}>
                <ReportesAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/configuracion"
            element={
              <ProtectedRoute allowedRoles={[1]}>
                <ConfiguracionAdmin />
              </ProtectedRoute>
            }
          />

          {/* Rutas de Ventas */}
          <Route
            path="/ventas"
            element={
              <ProtectedRoute allowedRoles={[2]}>
                <VentasPrincipal />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
