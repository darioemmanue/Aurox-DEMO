// src/context/SalesOrderContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
} from "react";

// --- ESTRUCTURA INICIAL DE DATOS ---
// Mapea directamente a las tablas ordenes_venta y detalle_orden_venta
const INITIAL_STATE = {
  header: {
    cliente_id: null,
    cliente_nombre: "Consumidor Final",
    usuario_vendedor_id: 1, // DEBE cargarse desde AuthContext
    estado_orden: "Pendiente",
    numero_factura: null,
    tipo_pago: "Efectivo",
    total_venta: 0.0,
    total_impuestos: 0.0,
    total_descuentos: 0.0,
  },
  items: [], // Arreglo de detalle_orden_venta
};

// --- FUNCIÓN DE CÁLCULO DE TOTALES (Lógica clave) ---
// Se llama cada vez que el carrito cambia
const _calculateTotals = (items) => {
  let totalVenta = 0;
  let totalImpuestos = 0;
  let totalDescuentos = 0;

  items.forEach((item) => {
    // Asumiendo impuesto_unitario y descuento_unitario son valores fijos por unidad
    const precioUnitario = item.precio_unitario;
    const impuestoUnitario = item.impuesto_unitario || 0; // Si no hay impuesto
    const descuentoUnitario = item.descuento_unitario || 0;

    const subtotalNeto = (precioUnitario - descuentoUnitario) * item.cantidad;
    const impuestosLinea = impuestoUnitario * item.cantidad;

    const totalLinea = subtotalNeto + impuestosLinea;

    totalVenta += totalLinea;
    totalImpuestos += impuestosLinea;
    totalDescuentos += descuentoUnitario * item.cantidad;
  });

  return {
    total_venta: totalVenta,
    total_impuestos: totalImpuestos,
    total_descuentos: totalDescuentos,
  };
};

// --- REDUCER (Lógica de State Management) ---
const salesReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const product = action.payload.product;
      const quantity = action.payload.quantity;

      // 1. Verificar si el producto ya existe en el carrito
      const existingItemIndex = state.items.findIndex(
        (i) => i.producto_id === product.producto_id
      );
      let updatedItems;

      if (existingItemIndex > -1) {
        // Si existe, incrementar la cantidad
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, cantidad: item.cantidad + quantity }
            : item
        );
      } else {
        // Si es nuevo, crear el objeto de detalle de orden
        const newItem = {
          producto_id: product.producto_id,
          sku: product.sku,
          nombre: product.nombre,
          cantidad: quantity,
          precio_unitario: product.precio_venta,
          impuesto_unitario: 0.0, // Debe calcularse con la tasa de impuesto
          descuento_unitario: 0.0,
          ubicacion_origen_id: product.ubicacion_origen_id || 1, // ID de la Ubicación de Stock
          lote_serie_id: product.lote_serie_id,
        };
        updatedItems = [...state.items, newItem];
      }

      const totals = _calculateTotals(updatedItems);
      return {
        ...state,
        items: updatedItems,
        header: { ...state.header, ...totals },
      };
    }

    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter(
        (i) => i.producto_id !== action.payload.producto_id
      );
      const totals = _calculateTotals(updatedItems);
      return {
        ...state,
        items: updatedItems,
        header: { ...state.header, ...totals },
      };
    }

    case "CLEAR_SALE":
      return INITIAL_STATE;

    default:
      return state;
  }
};

// --- CREACIÓN DEL CONTEXTO ---
const SalesOrderContext = createContext();

// --- HOOK PERSONALIZADO ---
export const useSalesOrder = () => useContext(SalesOrderContext);

// --- COMPONENTE PROVIDER ---
export const SalesOrderProvider = ({ children }) => {
  const [state, dispatch] = useReducer(salesReducer, INITIAL_STATE);

  // Funciones optimizadas para el contexto
  const addItem = useCallback((product, quantity = 1) => {
    dispatch({ type: "ADD_ITEM", payload: { product, quantity } });
  }, []);

  const removeItem = useCallback((producto_id) => {
    dispatch({ type: "REMOVE_ITEM", payload: { producto_id } });
  }, []);

  const clearSale = useCallback(() => {
    dispatch({ type: "CLEAR_SALE" });
  }, []);

  // El objeto value contiene el estado y las funciones que se exponen
  const value = {
    order: state,
    addItem,
    removeItem,
    clearSale,
    // ... otras funciones como updateQuantity, updateDiscount, setClient
  };

  return (
    <SalesOrderContext.Provider value={value}>
      {children}
    </SalesOrderContext.Provider>
  );
};
