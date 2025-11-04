// src/components/ProductScanner.jsx
import React, { useState, useCallback } from "react";
// Importamos el QuaggaScanner que ya tienes
import QuaggaScanner from "./QuaggaScanner.jsx";
import { useSalesOrder } from "../../../context/salesOrderContext.jsx";

// --- FUNCIÓN DE BÚSQUEDA EN LA API (Placeholder) ---
// ESTO ES LO QUE HACE LA CONSULTA A LA BD (tabla productos y inventario_stock)
const fetchProductByBarcode = async (barcode) => {
  // Simulación de datos:
  if (barcode === "7791293044477") {
    return {
      producto_id: 1,
      sku: "BEB-COC-500",
      nombre: "Coca Cola 500ml",
      precio_venta: 650.0,
      stock_disponible: 20,
      ubicacion_origen_id: 1,
      lote_serie_id: null,
    };
  }
  return null;
};

export default function ProductScanner() {
  const { addItem } = useSalesOrder();
  const [scanStatus, setScanStatus] = useState("Esperando escaneo...");

  const handleDetected = useCallback(
    async (code) => {
      if (scanStatus.includes("Procesando")) return;

      setScanStatus(`Procesando código: ${code}...`);

      try {
        const product = await fetchProductByBarcode(code);

        if (product) {
          // Llamada a la función del Context: añade el ítem al carrito
          addItem(product, 1);
          setScanStatus(`✅ ${product.nombre} añadido.`);
        } else {
          setScanStatus(`⚠️ Producto no encontrado para el código: ${code}`);
        }
      } catch (error) {
        console.error("Error al buscar producto:", error);
        setScanStatus("❌ Error de conexión.");
      } finally {
        // Permitir un nuevo escaneo
        setTimeout(() => setScanStatus("Listo para escanear..."), 2000);
      }
    },
    [addItem, scanStatus]
  );

  return (
    <div className="space-y-4 p-4 border rounded-lg shadow-md">
      <h3 className="text-xl font-bold">Módulo de Escaneo</h3>

      {/* Componente de Escaneo */}
      <QuaggaScanner onDetected={handleDetected} />

      <div
        className={`p-3 text-center rounded-md font-medium ${
          scanStatus.includes("✅")
            ? "bg-green-100 text-green-800"
            : scanStatus.includes("⚠️") || scanStatus.includes("❌")
            ? "bg-red-100 text-red-800"
            : "bg-blue-100 text-blue-800"
        }`}
      >
        {scanStatus}
      </div>
    </div>
  );
}
