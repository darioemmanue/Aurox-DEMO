import React from "react";
import { useSalesOrder } from "../../context/salesOrderContext.jsx";

const SalesCart = () => {
  const { order, removeItem } = useSalesOrder();

  const calculateLineTotal = (item) => {
    const precioNeto =
      item.precio_unitario - item.descuento_unitario + item.impuesto_unitario;
    return (precioNeto * item.cantidad).toFixed(2);
  };

  if (order.items.length === 0) {
    return (
      <div className="text-center p-10 text-gray-300">
        <p className="text-3xl mb-2">🛍️</p>
        <p>El carrito está vacío. Escaneá o buscá un producto.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <h3 className="text-white text-2xl font-light mb-4">
        Detalle de la Orden ({order.items.length})
      </h3>

      <table className="min-w-full divide-y divide-white/10 text-white">
        <thead>
          <tr className="text-gray-300 text-xs uppercase tracking-wider">
            <th className="px-3 py-2 text-left">Producto</th>
            <th className="px-3 py-2 text-center">Cantidad</th>
            <th className="px-3 py-2 text-right">Precio</th>
            <th className="px-3 py-2 text-right">Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {order.items.map((item) => (
            <tr key={item.producto_id} className="hover:bg-white/10 transition">
              <td className="px-3 py-3">{item.nombre}</td>
              <td className="px-3 py-3 text-center">
                <input
                  type="number"
                  min="1"
                  value={item.cantidad}
                  onChange={(e) => console.log(e.target.value)}
                  className="w-16 text-center rounded-md bg-white/20 border border-white/30 text-white"
                />
              </td>
              <td className="px-3 py-3 text-right">
                ${item.precio_unitario.toFixed(2)}
              </td>
              <td className="px-3 py-3 text-right font-semibold">
                ${calculateLineTotal(item)}
              </td>
              <td className="px-3 py-3 text-right">
                <button
                  onClick={() => removeItem(item.producto_id)}
                  className="text-red-300 hover:text-red-500 transition"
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
