import React from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaBoxOpen,
  FaTruck,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/authContext"; // Ajusta la ruta

export default function Layout({ children }) {
  const { user, logout } = useAuth();

  const menuItems = [
    { name: "Usuarios", icon: <FaUser />, path: "/admin/users" },
    { name: "Productos", icon: <FaBoxOpen />, path: "/admin/products" },
    { name: "Proveedores", icon: <FaTruck />, path: "/admin/proveedores" },
    { name: "Reportes", icon: <FaChartBar />, path: "/admin/reportes" },
    { name: "Configuración", icon: <FaCog />, path: "/admin/configuracion" },
  ];

  return (
    <div className="flex min-h-screen bg-[#37353E]">
      {/* Sidebar */}
      <aside className="w-50 shadow-lg p-4 flex flex-col justify-between">
        <div>
          {/* Nombre de usuario */}
          {user && (
            <div className="mb-8 text-white text-lg font-semibold">
              Hola, {user.name}
            </div>
          )}

          <h2 className="text-3xl font-bold mb-6 text-white">Menú</h2>

          {/* Menú */}
          <nav className="flex flex-col gap-3">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center gap-3 px-4 py-2 rounded-lg text-white hover:bg-blue-100 hover:text-blue-700 transition-all duration-300"
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="mt-6 mx-auto flex items-center gap-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-300"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
