import React from "react";
import Layout from "../../components/Layout/Layout";
import { motion } from "framer-motion";
import {
  FaBoxOpen,
  FaTruck,
  FaChartLine,
  FaClipboardList,
} from "react-icons/fa";

export default function PrincipalAdmin() {
  const cards = [
    {
      title: "Productos",
      icon: <FaBoxOpen />,
      description: "Añade, edita o elimina productos del inventario",
      path: "/admin/products",
    },
    {
      title: "Proveedores",
      icon: <FaTruck />,
      description: "Gestiona proveedores y relaciones comerciales",
      path: "/admin/proveedores",
    },
    {
      title: "Reportes",
      icon: <FaChartLine />,
      description: "Consulta el estado del stock y métricas de ventas",
      path: "/admin/reportes",
    },
    {
      title: "Pedidos",
      icon: <FaClipboardList />,
      description: "Visualiza pedidos pendientes y completados",
      path: "/admin/pedidos",
    },
  ];

  return (
    <Layout>
      <div className="relative h-full w-full">
        {/* Imagen de fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/azul-marino.jpg')" }}
        ></div>

        {/* Capa oscura */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Contenido */}
        <div className="relative z-10 flex flex-col items-start justify-center h-full p-10 text-white">
          <motion.h2
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-extrabold drop-shadow-lg mb-4"
          >
            Panel de Administración
          </motion.h2>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg max-w-2xl drop-shadow-md mb-8"
          >
            Gestiona productos, proveedores y monitorea inventarios en tiempo
            real desde un único lugar. Mantén tu stock siempre actualizado y
            toma decisiones informadas.
          </motion.p>

          {/* Cards de acceso rápido */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg flex flex-col items-start cursor-pointer hover:bg-white/20"
                onClick={() => (window.location.href = card.path)}
              >
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-sm">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
