import React, { useState, useCallback } from "react";
import QuaggaScanner from "./QuaggaScanner.jsx";
import { useSalesOrder } from "../../../context/salesOrderContext.jsx";

const fetchProductByBarcode = async (barcode) => {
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
          addItem(product, 1);
          setScanStatus(`✅ ${product.nombre} añadido.`);
        } else {
          setScanStatus(`⚠️ Producto no encontrado: ${code}`);
        }
      } catch (error) {
        console.error("Error al buscar producto:", error);
        setScanStatus("❌ Error de conexión.");
      } finally {
        setTimeout(() => setScanStatus("Listo para escanear..."), 2000);
      }
    },
    [addItem, scanStatus]
  );

  const getStatusColor = () => {
    if (scanStatus.includes("✅")) return "bg-green-600/30 text-green-200";
    if (scanStatus.includes("⚠️") || scanStatus.includes("❌"))
      return "bg-red-600/30 text-red-200";
    return "bg-cyan-600/30 text-cyan-100";
  };

  return (
    <div className="flex flex-col gap-4 bg-white/10 p-4 rounded-xl border border-white/20 shadow-md">
      <QuaggaScanner onDetected={handleDetected} />
      <div
        className={`p-3 text-center rounded-md font-medium transition-all ${getStatusColor()}`}
      >
        {scanStatus}
      </div>
    </div>
  );
}
