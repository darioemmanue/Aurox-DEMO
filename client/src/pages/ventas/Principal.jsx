// src/pages/SalesPOS.jsx
import React from "react";
import { SalesOrderProvider } from "../../context/salesOrderContext.jsx";
import ProductScanner from "../ventas/productScanner/productScanner.jsx";
// Componentes importados (asegúrate de que las rutas sean correctas)
import SalesCart from "../../components/cart/salesCart";
import SalesFinalization from "../../components/cart/salesFinalization/salesFinalization"; // Totales y Botón "Registrar Venta"

export default function SalesPOS() {
  return (
    // El proveedor envuelve toda la lógica de la venta
    <SalesOrderProvider>
      <div className="flex h-screen bg-gray-100">
        {/* ⬅️ Columna Izquierda: Escaneo, Búsqueda y Datos de la Orden */}

        <div className="w-1/3 p-4 border-r border-gray-300 flex flex-col space-y-4">
          <ProductScanner />
          {/* Placeholder para la selección de cliente */}
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h4 className="font-semibold mb-2">Cliente</h4>

            <input
              type="text"
              placeholder="Buscar o Añadir Cliente..."
              className="w-full p-2 border rounded"
            />

            {/* Aquí puedes usar la función setClient del Context */}
          </div>
        </div>
        {/* ➡️ Columna Derecha: Carrito y Totales */}
        <div className="w-2/3 p-4 flex flex-col">
          <h2 className="text-3xl font-light mb-4">Orden de Venta</h2>
          {/* Carrito / Tabla de Items */}
          <div className="flex-grow overflow-y-auto mb-4 bg-white rounded-lg shadow-md p-4">
            <SalesCart />
          </div>
          {/* Finalización de la Orden (Totales y Pago) */}
          <div className="mt-auto border-t pt-4 bg-white p-4 rounded-lg shadow-md">
            <SalesFinalization />
          </div>
        </div>
      </div>
    </SalesOrderProvider>
  );
}

// ⚠️ Se eliminaron las definiciones locales de SalesCart y SalesFinalization.
// Ahora, el archivo depende únicamente de las importaciones.
