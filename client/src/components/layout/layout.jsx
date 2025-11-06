import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUser,
  FaBoxOpen,
  FaTruck,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/authContext";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const sidebarRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const menuItems = [
    { name: "Usuarios", icon: <FaUser />, path: "/admin/users" },
    { name: "Productos", icon: <FaBoxOpen />, path: "/admin/products" },
    { name: "Proveedores", icon: <FaTruck />, path: "/admin/proveedores" },
    { name: "Reportes", icon: <FaChartBar />, path: "/admin/reportes" },
    { name: "Configuración", icon: <FaCog />, path: "/admin/configuracion" },
  ];

  const activeIndex = menuItems.findIndex(
    (item) => location.pathname === item.path
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        expanded
      ) {
        setExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [expanded]);

  return (
    <div className="flex min-h-screen bg-[#1f1e23] text-white overflow-hidden">
      {/* SIDEBAR */}
      <motion.aside
        ref={sidebarRef}
        onClick={() => setExpanded(true)}
        animate={{ width: expanded ? 230 : 78 }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 32,
          mass: 0.6,
        }}
        className="relative flex flex-col justify-between bg-[#232229] border-r border-gray-800/30 select-none z-10 shadow-md"
      >
        {/* NAV */}
        <div className="flex flex-col py-4 px-2 items-center">
          <nav className="flex flex-col w-full gap-1.5 mt-2">
            {menuItems.map((item, index) => {
              const active = activeIndex === index;
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Link
                    to={item.path}
                    className={`relative flex items-center gap-3 px-4 py-2 text-[15px] transition-colors duration-150 rounded-lg ${
                      active
                        ? "text-blue-400 font-medium"
                        : "text-gray-300 hover:text-blue-300"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-blue-600/20 border border-blue-500/20 rounded-lg -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 30,
                          mass: 0.6,
                        }}
                      />
                    )}
                    <motion.span
                      className="text-xl min-w-[24px] text-center"
                      whileTap={{ scale: 0.92 }}
                    >
                      {item.icon}
                    </motion.span>

                    <div
                      className="overflow-hidden"
                      style={{
                        width: expanded ? "auto" : 0,
                        transition: "width 0.25s ease",
                      }}
                    >
                      <motion.span
                        initial={{ opacity: 0, x: -8 }}
                        animate={{
                          opacity: expanded ? 1 : 0,
                          x: expanded ? 0 : -8,
                        }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="whitespace-nowrap"
                      >
                        {item.name}
                      </motion.span>
                    </div>
                  </Link>

                  {/* Tooltip */}
                  {!expanded && hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-[84px] top-1 bg-gray-900/95 text-xs text-white px-3 py-1.5 rounded-md shadow-lg pointer-events-none z-50"
                    >
                      {item.name}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* FOOTER */}
        <div className="p-3 border-t border-gray-700/40 flex flex-col items-center gap-3">
          {/* Bienvenida */}
          <div className="h-5 w-full text-center overflow-hidden">
            <AnimatePresence mode="wait">
              {expanded && user && (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="text-gray-400 text-xs select-none"
                >
                  Bienvenido,{" "}
                  <span className="font-medium text-gray-200">
                    {user.name.length > 14
                      ? user.name.split(" ")[0] // muestra solo el primer nombre si es largo
                      : user.name}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Botón logout */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={logout}
            className="flex items-center justify-center gap-2 w-full rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 py-2 transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500/40"
          >
            <FaSignOutAlt className="text-xl min-w-[24px]" />
            <div
              className="overflow-hidden"
              style={{
                width: expanded ? "auto" : 0,
                transition: "width 0.25s ease",
              }}
            >
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{
                  opacity: expanded ? 1 : 0,
                  x: expanded ? 0 : -6,
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="inline-block whitespace-nowrap text-sm font-medium"
              >
                Cerrar sesión
              </motion.span>
            </div>
          </motion.button>
        </div>
      </motion.aside>

      {/* CONTENIDO */}
      <motion.div
        key={location.pathname}
        className="flex-1 relative min-h-screen will-change-transform"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
