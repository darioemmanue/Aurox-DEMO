import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBuilding,
  FaUserCircle,
  FaCog,
  FaFileInvoice,
  FaPalette,
  FaUsers,
  FaBell,
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
  FaEdit,
  FaTrashAlt,
} from "react-icons/fa";

// --- MOCKUP DE DATOS ---
const mockAlertasBackend = [
  {
    id: 1,
    tipo_alerta: "STOCK_BAJO",
    umbral: "5",
    activo: 1,
    created_at: "2025-11-20 08:25:22",
    updated_at: "2025-11-20 08:25:22",
  },
  {
    id: 2,
    tipo_alerta: "VENCIMIENTO_PROXIMO_DIAS",
    umbral: "60",
    activo: 1,
    created_at: "2025-11-20 08:25:22",
    updated_at: "2025-11-20 08:25:22",
  },
  {
    id: 3,
    tipo_alerta: "BAJA_ROTACION_DIAS",
    umbral: "90",
    activo: 0,
    created_at: "2025-11-20 08:25:22",
    updated_at: "2025-11-20 08:25:22",
  },
];

// Mockup de productos que tienen stock bajo (umbral 5)
const mockAlertasDetalle = [
  {
    codigo: "AGU-VIL-500",
    nombre: "Agua Villavicencio 500ml",
    stock_actual: 3, // Menor que el umbral de 5
    umbral_minimo: 5,
    tipo: "STOCK_BAJO",
  },
  {
    codigo: "ALM-AZU-1KG",
    nombre: "Azúcar Ledesma 1kg",
    stock_actual: 4, // Menor que el umbral de 5
    umbral_minimo: 5,
    tipo: "STOCK_BAJO",
  },
];

// --- COMPONENTE DE ALERTA ACTIVA (STOCK BAJO) ---
function AlertasActivasMock({ detalle }) {
  if (detalle.length === 0) {
    return (
      <div className="mt-8 p-6 bg-green-500/20 rounded-xl flex items-center gap-3">
        <FaCheckCircle className="text-green-400 text-2xl" />
        <p className="font-semibold text-white">
          ¡Felicidades! No hay alertas de **Stock Bajo** activas actualmente.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-yellow-300">
        <FaExclamationTriangle /> ⚠️ Stock Bajo Activo
      </h3>
      <div className="max-h-60 overflow-y-auto rounded-xl shadow-lg bg-red-800/20 border border-red-500/30">
        <table className="w-full text-white text-sm">
          <thead className="bg-red-700/40 sticky top-0">
            <tr>
              <th className="p-3 text-left">Producto</th>
              <th className="p-3 text-left">Código</th>
              <th className="p-3 text-center">Stock Actual</th>
              <th className="p-3 text-center">Umbral Configurado</th>
            </tr>
          </thead>
          <tbody>
            {detalle.map((item, idx) => (
              <tr
                key={idx}
                className="hover:bg-red-700/30 transition-colors border-b border-red-500/20"
              >
                <td className="p-3 font-semibold">{item.nombre}</td>
                <td className="p-3 text-white/80">{item.codigo}</td>
                <td className="p-3 text-center text-red-400 font-bold">
                  {item.stock_actual}
                </td>
                <td className="p-3 text-center text-yellow-300">
                  {item.umbral_minimo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-white/60 mt-3">
        *Estos productos están por debajo del umbral de stock bajo (5 unidades).
      </p>
    </div>
  );
}

// --- COMPONENTE PRINCIPAL ---
export default function ConfiguracionAdmin() {
  const [empresa, setEmpresa] = useState({
    nombre: "Mi Comercio S.A.",
    direccion: "Av. Principal 123",
    telefono: "+54 11 5555-1234",
    email: "contacto@micomercio.com",
    cuit: "23-45678912-3",
  });

  const [perfil, setPerfil] = useState({
    nombre: "Administrador",
    email: "admin@micomercio.com",
    rol: "Super Admin",
    avatar: "/Aurox.png",
  });

  const opciones = [
    { title: "Empresa", icon: <FaBuilding />, section: "empresa" },
    { title: "Perfil", icon: <FaUserCircle />, section: "perfil" },
    { title: "Usuarios", icon: <FaUsers />, section: "usuarios" },
    { title: "Alertas", icon: <FaBell />, section: "alertas" },
    { title: "Sistema", icon: <FaCog />, section: "sistema" },
    { title: "Fiscal", icon: <FaFileInvoice />, section: "fiscal" },
    { title: "Tema", icon: <FaPalette />, section: "tema" },
  ];

  const [seccionActiva, setSeccionActiva] = useState("alertas"); // Iniciar en Alertas

  // 🔔 ALERTAS DESDE EL BACKEND (CONFIGURACIÓN)
  const [alertas, setAlertas] = useState([]);
  // 🚨 DETALLE DE ALERTAS ACTIVAS (PRODUCTOS AFECTADOS)
  const [alertasDetalle, setAlertasDetalle] = useState([]);

  useEffect(() => {
    const fetchAlertas = async () => {
      // Simular la carga de configuración de alertas
      setAlertas(mockAlertasBackend);
      // Simular la carga del detalle de los productos con stock bajo
      setAlertasDetalle(mockAlertasDetalle);
    };

    fetchAlertas();
  }, []);

  // Función de ayuda para formatear el tipo de alerta
  const formatTipoAlerta = (tipo) => {
    return tipo
      .replace(/_/g, " ")
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const handleEdit = (id) => {
    alert(`Editando configuración de alerta ID: ${id}`);
  };

  const handleDelete = (id) => {
    alert(`Eliminando configuración de alerta ID: ${id}`);
  };

  return (
    <Layout>
      <div className="relative h-screen w-full overflow-hidden">
        {/* FONDO */}
        <div
          className="absolute inset-0 bg-cover bg-center brightness-75"
          style={{ backgroundImage: "url('/fondo-login4.jpg')" }}
        />
        {/* CAPA */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

        {/* CONTENIDO */}
        <div className="relative z-10 flex h-full w-full p-10 gap-10 text-white">
          {/* SIDEBAR */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="w-64 h-full bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl p-6 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl font-extrabold mb-6">Configuración</h2>

              <div className="flex flex-col gap-3">
                {opciones.map((op, idx) => (
                  <motion.div
                    whileHover={{ scale: 1.03, x: 4 }}
                    key={idx}
                    onClick={() => setSeccionActiva(op.section)}
                    className={`cursor-pointer flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                      ${
                        seccionActiva === op.section
                          ? "bg-white/30 shadow-lg"
                          : "bg-white/10 hover:bg-white/20"
                      }`}
                  >
                    <div className="text-xl">{op.icon}</div>
                    <p className="text-md font-semibold">{op.title}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="text-xs text-white/60 text-center">
              Panel de administración ©2025
            </div>
          </motion.div>

          {/* PANEL PRINCIPAL */}
          <motion.div
            key={seccionActiva}
            className="flex-1 bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-2xl overflow-y-auto" // Added overflow-y-auto for content
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AnimatePresence mode="wait">
              {/* ------------------ EMPRESA ------------------ */}
              {seccionActiva === "empresa" && (
                <motion.div key="empresa">
                  <h2 className="text-3xl font-bold mb-6">Datos de la Empresa</h2>
                  {/* ... Contenido de Empresa ... */}
                  <div className="grid grid-cols-2 gap-6">
                    {Object.keys(empresa).map((key) => (
                      <div key={key} className="flex flex-col">
                        <label className="text-white/70 mb-1 capitalize text-sm">
                          {key}
                        </label>
                        <input
                          className="p-3 rounded-lg bg-white/20 text-white border border-white/20"
                          value={empresa[key]}
                          onChange={(e) =>
                            setEmpresa({ ...empresa, [key]: e.target.value })
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="mt-8 px-6 py-3 bg-green-500/40 hover:bg-green-500/60 rounded-xl shadow-lg border border-white/20"
                  >
                    Guardar cambios
                  </motion.button>
                </motion.div>
              )}
              {/* ------------------ PERFIL ------------------ */}
              {seccionActiva === "perfil" && (
                <motion.div key="perfil">
                  <h2 className="text-3xl font-bold mb-6">Perfil del Usuario</h2>
                  {/* ... Contenido de Perfil ... */}
                  <div className="flex items-center gap-8 mb-10">
                    <img
                      src={perfil.avatar}
                      className="w-28 h-28 rounded-full border border-white/30 shadow-xl"
                      alt="Avatar"
                    />
                    <div>
                      <p className="text-xl font-bold">{perfil.nombre}</p>
                      <p className="text-white/80">{perfil.email}</p>
                      <p className="text-white/60 text-sm">Rol: {perfil.rol}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {Object.keys(perfil).map(
                      (key) =>
                        key !== "avatar" && (
                          <div key={key} className="flex flex-col">
                            <label className="text-white/70 mb-1 capitalize text-sm">
                              {key}
                            </label>
                            <input
                              className="p-3 rounded-lg bg-white/20 border border-white/20"
                              value={perfil[key]}
                              onChange={(e) =>
                                setPerfil({ ...perfil, [key]: e.target.value })
                              }
                            />
                          </div>
                        )
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="mt-8 px-6 py-3 bg-green-500/40 hover:bg-green-500/60 rounded-xl shadow-lg border border-white/20"
                  >
                    Guardar cambios
                  </motion.button>
                </motion.div>
              )}

              {/* ------------------ ALERTAS ------------------ */}
              {seccionActiva === "alertas" && (
                <motion.div key="alertas">
                  <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                    <FaBell className="text-yellow-300" /> Configuración de Alertas
                  </h2>

                  <p className="text-white/80 mb-6">
                    Define los umbrales y el estado de las notificaciones automáticas del sistema.
                  </p>
                  
                  {/* --- MOCKUP DE ALERTA ACTIVA (DETALLE) --- */}
                  <AlertasActivasMock detalle={alertasDetalle} />
                  
                  <h3 className="text-xl font-bold mb-4 mt-10 flex items-center gap-2">
                    <FaCog /> Reglas de Configuración
                  </h3>

                  {/* TABLA DE ALERTAS (CONFIGURACIÓN) */}
                  <div className="overflow-hidden rounded-xl shadow-lg bg-white/10 backdrop-blur-xl border border-white/20">
                    <table className="w-full text-white text-sm">
                      <thead className="bg-white/20">
                        <tr>
                          <th className="p-3 text-left">ID</th>
                          <th className="p-3 text-left">Tipo de Alerta</th>
                          <th className="p-3 text-left">Umbral</th>
                          <th className="p-3 text-left">Estado</th>
                          <th className="p-3 text-left">Última Modificación</th>
                          <th className="p-3 text-center">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {alertas.map((a, idx) => (
                          <tr
                            key={idx}
                            className="hover:bg-white/10 transition-colors border-b border-white/10"
                          >
                            <td className="p-3">{a.id}</td>

                            <td className="p-3 font-semibold">
                              {formatTipoAlerta(a.tipo_alerta)}
                            </td>

                            <td className="p-3">
                              {a.umbral}
                              {a.tipo_alerta.includes("DIAS")
                                ? " días"
                                : a.tipo_alerta.includes("STOCK")
                                ? " unidades"
                                : ""}
                            </td>

                            <td className="p-3">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center justify-center gap-2
                                ${
                                  a.activo
                                    ? "bg-green-500/40 text-green-200"
                                    : "bg-red-500/40 text-red-200"
                                }`}
                              >
                                {a.activo ? <FaCheckCircle /> : <FaTimesCircle />}
                                {a.activo ? "Activo" : "Inactivo"}
                              </span>
                            </td>

                            <td className="p-3 text-white/70">
                              {a.updated_at.split(" ")[0]}
                            </td>
                            <td className="p-3 text-center flex gap-2 justify-center">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                className="text-blue-400 hover:text-blue-300 p-1"
                                onClick={() => handleEdit(a.id)}
                                title="Editar"
                              >
                                <FaEdit />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                className="text-red-400 hover:text-red-300 p-1"
                                onClick={() => handleDelete(a.id)}
                                title="Eliminar"
                              >
                                <FaTrashAlt />
                              </motion.button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="mt-8 px-6 py-3 bg-blue-500/40 hover:bg-blue-500/60 rounded-xl shadow-lg border border-white/20"
                  >
                    + Agregar Nueva Alerta
                  </motion.button>
                </motion.div>
              )}
              {/* ------------------ RESTO DE SECCIONES ------------------ */}
              {seccionActiva === "usuarios" && (
                <motion.div key="usuarios">
                  <h2 className="text-3xl font-bold mb-4">Usuarios y Permisos</h2>
                  <p className="text-white/80 text-lg">
                    Gestiona roles, accesos y permisos del sistema.
                  </p>
                </motion.div>
              )}
              {seccionActiva === "sistema" && (
                <motion.div key="sistema">
                  <h2 className="text-3xl font-bold mb-4">Preferencias del Sistema</h2>
                  <p className="text-white/80 text-lg">Ajustes generales del sistema.</p>
                </motion.div>
              )}
              {seccionActiva === "fiscal" && (
                <motion.div key="fiscal">
                  <h2 className="text-3xl font-bold mb-4">Información Fiscal</h2>
                  <p className="text-white/80 text-lg">
                    Datos impositivos, facturación y CUIT.
                  </p>
                </motion.div>
              )}
              {seccionActiva === "tema" && (
                <motion.div key="tema">
                  <h2 className="text-3xl font-bold mb-4">Apariencia / Tema</h2>
                  <p className="text-white/80 text-lg mb-4">
                    Personaliza la apariencia de la plataforma.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="px-5 py-3 bg-blue-500/40 hover:bg-blue-500/60 rounded-xl border border-white/30 shadow-lg"
                  >
                    Cambiar Tema
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}