// src/components/SalesCart.jsx
import React from "react";
import { useSalesOrder } from "../../context/salesOrderContext.jsx";

const SalesCart = () => {
  // Obtenemos los datos del carrito y las funciones de modificación
  const { order, removeItem, updateItemQuantity } = useSalesOrder();

  // Función de cálculo para mostrar el total de la línea (Cantidad * Precio Unitario Neto)
  const calculateLineTotal = (item) => {
    const precioNetoUnitario =
      item.precio_unitario - item.descuento_unitario + item.impuesto_unitario;
    return (precioNetoUnitario * item.cantidad).toFixed(2);
  };

  if (order.items.length === 0) {
    return (
      <div className="text-center p-10 text-gray-500">
        <p className="text-2xl mb-2">🛍️</p>
        <p>
          El carrito está vacío. ¡Escanea o busca un producto para comenzar!
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-2xl font-bold mb-4 text-gray-800">
        Detalle de la Orden ({order.items.length} ítems)
      </h3>

      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/2">
              Producto
            </th>
            <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
              Cantidad
            </th>
            <th className="px-3 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
              Precio Unitario
            </th>
            <th className="px-3 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
              Total
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {order.items.map((item) => (
            <tr key={item.producto_id}>
              <td className="px-3 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                {item.nombre}
                {item.descuento_unitario > 0 && (
                  <span className="ml-2 text-xs text-red-500">
                    (Desc. Aplicado)
                  </span>
                )}
              </td>
              <td className="px-3 py-3 whitespace-nowrap text-center">
                {/* Input para cambiar la cantidad */}
                <input
                  type="number"
                  min="1"
                  value={item.cantidad}
                  onChange={(e) => {
                    const newQuantity = parseInt(e.target.value) || 1;
                    // TODO: Implementar updateItemQuantity en SalesOrderContext
                    // updateItemQuantity(item.producto_id, newQuantity);
                    console.log(`Actualizar ${item.nombre} a ${newQuantity}`);
                  }}
                  className="w-16 text-center border rounded p-1"
                />
              </td>
              <td className="px-3 py-3 whitespace-nowrap text-right text-sm text-gray-500">
                ${item.precio_unitario.toFixed(2)}
              </td>
              <td className="px-3 py-3 whitespace-nowrap text-right text-sm font-semibold">
                ${calculateLineTotal(item)}
              </td>
              <td className="pr-3 py-3 text-right whitespace-nowrap text-sm font-medium">
                {/* Botón para eliminar el ítem */}
                <button
                  onClick={() => removeItem(item.producto_id)}
                  className="text-red-600 hover:text-red-900 transition-colors"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesCart;
