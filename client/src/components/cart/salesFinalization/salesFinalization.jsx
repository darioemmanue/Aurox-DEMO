import React, { useState } from "react";
import { motion } from "framer-motion";
import { useSalesOrder } from "../../../context/salesOrderContext.jsx";

// Simula la llamada al backend
const registerSaleAPI = async (orderData) => {
  console.log("📦 Enviando datos de venta al servidor:", orderData);

  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          success: true,
          orderId: 101,
          invoiceNumber: "INV-00101",
        }),
      1000
    )
  );
};

export default function SalesFinalization() {
  const { order, clearSale } = useSalesOrder();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentType, setPaymentType] = useState("Efectivo");
  const [reference, setReference] = useState("");

  const { header } = order;

  const handleFinalize = async () => {
    if (order.items.length === 0) return;

    setIsLoading(true);
    try {
      const fullOrderData = {
        ...header,
        tipo_pago: paymentType,
        referencia: reference,
        items: order.items,
      };

      const response = await registerSaleAPI(fullOrderData);

      if (response.success) {
        alert(
          `✅ Venta registrada correctamente.\nTotal: $${header.total_venta.toFixed(
            2
          )}\nFactura: ${response.invoiceNumber}`
        );
        clearSale();
      } else {
        alert("⚠️ Error al registrar la venta. Revisá los datos.");
      }
    } catch (error) {
      console.error("Error en la venta:", error);
      alert("❌ Ocurrió un error inesperado al contactar al servidor.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-5 text-white"
    >
      {/* 💳 Opciones de Pago */}
      <div className="flex flex-col lg:flex-row gap-4">
        <select
          value={paymentType}
          onChange={(e) => setPaymentType(e.target.value)}
          className="flex-1 p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          <option value="Efectivo">Efectivo</option>
          <option value="Tarjeta">Tarjeta</option>
          <option value="Transferencia">Transferencia</option>
        </select>

        <input
          type="text"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          placeholder="Referencia / N° Factura (opcional)"
          className="flex-1 p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
      </div>

      {/* 📊 Totales */}
      <div className="rounded-xl bg-white/10 border border-white/20 p-4 space-y-2 shadow-md">
        <div className="flex justify-between text-gray-200">
          <span>Subtotal:</span>
          <span>
            $
            {(
              header.total_venta -
              header.total_impuestos +
              header.total_descuentos
            ).toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-gray-300">
          <span>Impuestos (IVA/Otros):</span>
          <span className="text-red-300">
            ${header.total_impuestos.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-gray-300">
          <span>Descuentos:</span>
          <span className="text-red-400">
            -${header.total_descuentos.toFixed(2)}
          </span>
        </div>

        <div className="border-t border-white/10 my-2"></div>

        <div className="flex justify-between text-2xl font-semibold">
          <span>Total Final:</span>
          <span className="text-green-400">
            ${header.total_venta.toFixed(2)}
          </span>
        </div>
      </div>

      {/* 🧾 Botones */}
      <div className="flex flex-col gap-3">
        <motion.button
          onClick={handleFinalize}
          disabled={order.items.length === 0 || isLoading}
          whileHover={{
            scale: order.items.length > 0 && !isLoading ? 1.02 : 1,
          }}
          whileTap={{
            scale: order.items.length > 0 && !isLoading ? 0.97 : 1,
          }}
          className={`w-full py-4 rounded-lg text-lg font-semibold tracking-wide shadow-lg transition-all ${
            order.items.length > 0 && !isLoading
              ? "bg-cyan-600 hover:bg-cyan-700 text-white"
              : "bg-gray-500/50 text-gray-300 cursor-not-allowed"
          }`}
        >
          {isLoading ? "Procesando venta..." : "Registrar venta y cobrar"}
        </motion.button>

        <button
          onClick={clearSale}
          className="w-full py-2 rounded-lg text-sm bg-white/10 text-gray-300 hover:bg-white/20 transition-all border border-white/20"
        >
          Cancelar venta
        </button>
      </div>
    </motion.div>
  );
}
