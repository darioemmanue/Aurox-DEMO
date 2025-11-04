// src/components/SalesFinalization.jsx
import React, { useState } from "react";
import { useSalesOrder } from "../../../context/salesOrderContext.jsx";

// Simulación de la llamada a la API de registro
const registerSaleAPI = async (orderData) => {
  // Aquí es donde harías el fetch POST a tu API /backend (Node.js, PHP, Python, etc.)
  // que ejecutará la transacción SQL en tu base de datos 'aurox'.
  console.log("Datos enviados al servidor para el registro SQL:", orderData);

  // Simulación de una espera de la transacción
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({ success: true, orderId: 101, invoiceNumber: "INV-00101" }),
      1000
    )
  );
};

const SalesFinalization = () => {
  const { order, clearSale } = useSalesOrder();
  const [isLoading, setIsLoading] = useState(false);

  const { header } = order;

  const handleFinalize = async () => {
    if (order.items.length === 0) return;

    setIsLoading(true);
    try {
      // Se prepara el objeto final con los datos del header y los items
      const fullOrderData = {
        ...header,
        items: order.items,
      };

      // 1. Llamada al backend
      const response = await registerSaleAPI(fullOrderData);

      if (response.success) {
        // 2. Éxito: Mostrar mensaje y limpiar el carrito
        alert(
          `Venta registrada con éxito. Total: $${header.total_venta.toFixed(
            2
          )}. Factura: ${response.invoiceNumber}`
        );
        clearSale();
      } else {
        alert(
          "Error al registrar la venta. Por favor, revisa el stock y los datos."
        );
      }
    } catch (error) {
      console.error("Error en el proceso de venta:", error);
      alert("Ocurrió un error inesperado al contactar al servidor.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Opciones de Pago */}
      <div className="flex space-x-4">
        <select className="flex-grow p-2 border rounded">
          <option value="Efectivo">Tipo de Pago: Efectivo</option>
          <option value="Tarjeta">Tipo de Pago: Tarjeta</option>
          <option value="Transferencia">Tipo de Pago: Transferencia</option>
        </select>
        <input
          type="text"
          placeholder="Referencia/Nro Factura (Opcional)"
          className="flex-grow p-2 border rounded"
        />
      </div>

      {/* Resumen de Totales */}
      <div className="border-t pt-3 space-y-2">
        <div className="flex justify-between text-base text-gray-700">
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
        <div className="flex justify-between text-base text-gray-700">
          <span>Impuestos (IVA/Otros):</span>
          <span className="text-red-600">
            ${header.total_impuestos.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between text-base text-gray-700">
          <span>Descuentos:</span>
          <span className="text-red-600">
            -${header.total_descuentos.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Total Final */}
      <div className="flex justify-between font-extrabold text-3xl border-t pt-3">
        <span>TOTAL FINAL:</span>
        <span className="text-green-600">${header.total_venta.toFixed(2)}</span>
      </div>

      {/* Botón de Pago */}
      <button
        onClick={handleFinalize}
        disabled={order.items.length === 0 || isLoading}
        className={`w-full py-4 text-xl font-bold rounded shadow-lg transition-colors ${
          order.items.length > 0 && !isLoading
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gray-400 text-gray-700 cursor-not-allowed"
        }`}
      >
        {isLoading ? "Procesando Venta..." : "REGISTRAR VENTA Y COBRAR"}
      </button>
      <button
        onClick={clearSale}
        className="w-full py-2 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
      >
        Cancelar Venta
      </button>
    </div>
  );
};

export default SalesFinalization;
