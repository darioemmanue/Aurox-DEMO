import React from "react";
import { motion } from "framer-motion";
import { SalesOrderProvider } from "../../context/salesOrderContext.jsx";
import ProductScanner from "../ventas/productScanner/productScanner.jsx";
import SalesCart from "../../components/cart/salesCart";
import SalesFinalization from "../../components/cart/salesFinalization/salesFinalization";
import fondoLogin from "/fondo-login1.jpg";

export default function SalesPOS() {
  return (
    <SalesOrderProvider>
      <div
        className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden"
        style={{
          backgroundImage: `url(${fondoLogin})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay oscuro para contraste */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0" />

        {/* Contenedor principal */}
        <div className="relative z-10 flex flex-1 flex-col lg:flex-row p-6 gap-6">
          {/* 🧾 Columna Izquierda */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 p-6 flex flex-col gap-6"
          >
            <h2 className="text-white text-2xl font-light tracking-wide">
              Módulo de Escaneo
            </h2>
            <ProductScanner />

            {/* Cliente */}
            <div className="bg-white/10 p-4 rounded-xl border border-white/20 shadow-md">
              <h4 className="text-white font-semibold mb-2">Cliente</h4>
              <input
                type="text"
                placeholder="Buscar o Añadir Cliente..."
                className="w-full p-2 rounded-md bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
          </motion.div>

          {/* 🛒 Columna Derecha */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-2/3 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 p-6 flex flex-col"
          >
            <h2 className="text-white text-3xl font-light mb-4">
              Orden de Venta
            </h2>

            {/* Carrito */}
            <div className="flex-grow overflow-y-auto mb-4 bg-white/10 rounded-xl p-4 border border-white/20">
              <SalesCart />
            </div>

            {/* Finalización */}
            <div className="mt-auto bg-white/10 rounded-xl border border-white/20 p-4">
              <SalesFinalization />
            </div>
          </motion.div>
        </div>
      </div>
    </SalesOrderProvider>
  );
}
