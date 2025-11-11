import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InventarioService from "../../API/Inventario.API";
import { ProductService } from "../../API/productos.API";

const InventarioPage = () => {
  const [inventario, setInventario] = useState([]);
  const [productos, setProductos] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const inv = await InventarioService.getAll();
      const prods = await ProductService.getAllProducts();

      const map = {};
      prods.forEach((p) => (map[p.id] = p.nombre));

      setProductos(map);
      setInventario(inv);
    } catch (error) {
      console.error("Error cargando inventario:", error);
    }
  };

  const handleCopy = (item) => {
    navigator.clipboard.writeText(JSON.stringify(item, null, 2));
  };

  const handleRowDoubleClick = (item) => {
    setSelectedItem(item);
    setPanelOpen(true);
  };

  const closePanel = () => {
    setPanelOpen(false);
    setSelectedItem(null);
  };

  return (
    // ✅ AJUSTE 1: Usamos 'min-h-' para que el contenedor crezca con el contenido de la tabla.
    <div className="p-4 relative min-h-[calc(80vh-2rem)] text-white">
      {/* ✅ Contenedor principal GLASS de la tabla */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-br from-[#0d1a2e]/60 to-[#0f2344]/40 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl z-10"
      >
        {/* ✅ TABLA SCROLLABLE */}
        <div className="overflow-y-auto max-h-[100vh] no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-50 bg-[#0f1b2d]/80 backdrop-blur-xl">
              <tr className="text-blue-200 uppercase text-sm font-semibold tracking-wide">
                {[
                  "ID",
                  "Producto",
                  "Ubicación",
                  "Cantidad",
                  "Actualización",
                  "Acciones",
                ].map((header) => (
                  <th
                    key={header}
                    className="px-6 py-2 border-b border-white/10"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {inventario.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="
 border-b border-white/10 hover:bg-white/10
 transition-all duration-200 cursor-pointer
 "
                  onDoubleClick={() => handleRowDoubleClick(item)}
                >
                  <td className="px-6 py-2 text-white/95">{item.id}</td>

                  <td className="px-6 py-2 text-blue-200 font-semibold drop-shadow-sm">
                    {productos[item.producto_id] || "Desconocido"}
                  </td>

                  <td className="px-6 py-2 text-white/85">
                    {item.ubicacion_id}
                  </td>

                  <td className="px-6 py-2 text-white/85">
                    {item.cantidad_disponible}
                  </td>

                  <td className="px-6 py-2 text-white/70">
                    {new Date(item.ultima_actualizacion).toLocaleString()}
                  </td>

                  <td className="px-6 py-2">
                    <div className="flex items-center gap-3 justify-center">
                      <button className="px-3 py-1 rounded-xl bg-blue-500/30 hover:bg-blue-500/50 text-blue-100 transition-all">
                        Editar
                      </button>

                      <button
                        onClick={() => handleCopy(item)}
                        className="px-3 py-1 rounded-xl bg-cyan-500/30 hover:bg-cyan-500/50 text-cyan-100 transition-all"
                      >
                        Copiar
                      </button>

                      <button className="px-3 py-1 rounded-xl bg-red-500/30 hover:bg-red-500/50 text-red-100 transition-all">
                        Borrar
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      {/* PANEL/MODAL */}
      <AnimatePresence>
        {panelOpen && selectedItem && (
          // ✅ AJUSTE 3: Contenedor de Overlay con alto z-index
          <div className="fixed inset-0 bg-black/50 z-[990]">
            <motion.div // Animación ajustada para que parezca un modal
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="
                // ✅ AJUSTE 4: Posicionamiento para centrar el modal en el viewport
 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
 
                w-full max-w-lg md:max-w-xl rounded-xl // Ancho de modal
 bg-white/10 backdrop-blur-2xl shadow-2xl border border-white/20
 p-6 z-[1000] text-white // z-index superior
 "
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">Detalle de Inventario</h2>

                <button
                  onClick={closePanel}
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full"
                >
                  ✕
                </button>
              </div>
              {/* Contenido del modal con scroll interno */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto pr-2">
                <div>
                  <p className="text-sm text-indigo-300">ID:</p>
                  <p className="text-white">{selectedItem.id}</p>
                </div>

                <div>
                  <p className="text-sm text-indigo-300">Producto:</p>

                  <p className="text-white">
                    {productos[selectedItem.producto_id] || "Desconocido"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-indigo-300">Ubicación:</p>

                  <p className="text-white">{selectedItem.ubicacion_id}</p>
                </div>

                <div>
                  <p className="text-sm text-indigo-300">
                    Cantidad Disponible:
                  </p>

                  <p className="text-white">
                    {selectedItem.cantidad_disponible}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-sm text-indigo-300">
                    Última Actualización:
                  </p>

                  <p className="text-white">
                    {new Date(
                      selectedItem.ultima_actualizacion
                    ).toLocaleString()}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InventarioPage;
