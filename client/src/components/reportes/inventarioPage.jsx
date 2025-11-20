import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InventarioService from "../../API/inventario.API";
import { ProductService } from "../../API/productos.API";

const InventarioPage = () => {
  const [productosFull, setProductosFull] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);

  const [form, setForm] = useState({
    producto_id: "",
    ubicacion_id: "",
    cantidad_disponible: "",
    lote_serie_id: "",
  });

  // Cargar datos
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const inv = await InventarioService.getAll();
      const prods = await ProductService.getAllProducts({ limit: 99999 });

      const invMap = {};
      inv.forEach((row) => (invMap[row.producto_id] = row));

      const combined = prods.map((prod) => ({
        ...prod,
        inventario: invMap[prod.id] || null,
      }));

      setProductosFull(combined);
    } catch (error) {
      console.error("Error cargando datos:", error);
    }
  };

  // Abrir panel de edición
  const openEdit = (item) => {
    setSelectedItem(item);
    setIsEditing(true);
    setPanelOpen(true);
  };

  // Guardar cambios en edición
  const handleUpdate = async () => {
    await InventarioService.update(selectedItem.id, selectedItem);
    loadData();
    closePanel();
  };

  const closePanel = () => {
    setPanelOpen(false);
    setSelectedItem(null);
    setIsEditing(false);
  };

  // Crear inventario
  const handleCreate = async () => {
    await InventarioService.create(form);
    loadData();
    closeCreate();
  };

  const closeCreate = () => {
    setCreateOpen(false);
    setForm({
      producto_id: "",
      ubicacion_id: "",
      cantidad_disponible: "",
      lote_serie_id: "",
    });
  };

  const cardClass =
    "bg-gradient-to-br from-[#0c1627]/80 to-[#101f35]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl";

  return (
    <div className="p-6 relative min-h-[85vh] text-white">
      <button
        onClick={() => setCreateOpen(true)}
        className="mb-4 px-5 py-2 bg-green-500/20 hover:bg-green-500/40 border border-green-400/20 rounded-xl transition-all"
      >
        ➕ Agregar Stock
      </button>

      {/* TABLA */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cardClass}
      >
        <div className="overflow-auto max-h-[75vh] rounded-2xl">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 bg-[#122035]/90 backdrop-blur-lg text-blue-200 text-sm uppercase tracking-wide">
              <tr>
                {[
                  "ID",
                  "Producto",
                  "Categoría",
                  "Cantidad",
                  "Actualizado",
                  "Acciones",
                ].map((h) => (
                  <th key={h} className="px-6 py-3 border-b border-white/10">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {productosFull.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.01 }}
                  className="hover:bg-white/10 border-b border-white/5 transition-all"
                >
                  <td className="px-6 py-3">{item.id}</td>
                  <td className="px-6 py-3 font-semibold text-blue-200">
                    {item.nombre}
                  </td>
                  <td className="px-6 py-3 text-white/80">
                    {item.categoria || "—"}
                  </td>

                  <td className="px-6 py-3">
                    {item.inventario ? (
                      <span className="text-green-300">
                        {item.inventario.cantidad_disponible}
                      </span>
                    ) : (
                      <span className="text-red-300 italic">Sin stock</span>
                    )}
                  </td>

                  <td className="px-6 py-3 text-white/60">
                    {item.inventario
                      ? new Date(
                          item.inventario.ultima_actualizacion
                        ).toLocaleString()
                      : "—"}
                  </td>

                  <td className="px-6 py-3">
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={() =>
                          item.inventario && openEdit(item.inventario)
                        }
                        className={`px-3 py-1 rounded-xl transition ${
                          item.inventario
                            ? "bg-blue-500/30 hover:bg-blue-500/50"
                            : "bg-gray-600/30 cursor-not-allowed"
                        }`}
                        disabled={!item.inventario}
                      >
                        Editar
                      </button>

                      <button
                        className="px-3 py-1 rounded-xl bg-cyan-500/30 hover:bg-cyan-500/50 transition"
                        onClick={() =>
                          navigator.clipboard.writeText(
                            JSON.stringify(item, null, 2)
                          )
                        }
                      >
                        Copiar
                      </button>

                      <button
                        onClick={async () => {
                          if (!item.inventario) return;
                          await InventarioService.delete(item.inventario.id);
                          loadData();
                        }}
                        className={`px-3 py-1 rounded-xl transition ${
                          item.inventario
                            ? "bg-red-500/30 hover:bg-red-500/50"
                            : "bg-gray-600/30 cursor-not-allowed"
                        }`}
                        disabled={!item.inventario}
                      >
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

      {/* PANEL GENERAL (DETALLE + EDICIÓN) */}
      <AnimatePresence>
        {panelOpen && selectedItem && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 p-6 rounded-2xl bg-gradient-to-b from-[#0c1627]/80 to-[#152843]/80 backdrop-blur-xl border border-white/20 shadow-2xl"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  {isEditing ? "Editar Inventario" : "Detalle Inventario"}
                </h2>
                <button
                  onClick={closePanel}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full"
                >
                  ✕
                </button>
              </div>

              {/* Campos */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-blue-300">Producto ID</p>
                  {isEditing ? (
                    <input
                      value={selectedItem.producto_id}
                      onChange={(e) =>
                        setSelectedItem((s) => ({
                          ...s,
                          producto_id: e.target.value,
                        }))
                      }
                      className="w-full bg-white/10 p-2 rounded"
                    />
                  ) : (
                    <p>{selectedItem.producto_id}</p>
                  )}
                </div>

                <div>
                  <p className="text-sm text-blue-300">Ubicación</p>
                  {isEditing ? (
                    <input
                      value={selectedItem.ubicacion_id}
                      onChange={(e) =>
                        setSelectedItem((s) => ({
                          ...s,
                          ubicacion_id: e.target.value,
                        }))
                      }
                      className="w-full bg-white/10 p-2 rounded"
                    />
                  ) : (
                    <p>{selectedItem.ubicacion_id}</p>
                  )}
                </div>

                <div>
                  <p className="text-sm text-blue-300">Cantidad</p>
                  {isEditing ? (
                    <input
                      type="number"
                      value={selectedItem.cantidad_disponible}
                      onChange={(e) =>
                        setSelectedItem((s) => ({
                          ...s,
                          cantidad_disponible: e.target.value,
                        }))
                      }
                      className="w-full bg-white/10 p-2 rounded"
                    />
                  ) : (
                    <p>{selectedItem.cantidad_disponible}</p>
                  )}
                </div>

                <div>
                  <p className="text-sm text-blue-300">Lote/Serie</p>
                  {isEditing ? (
                    <input
                      value={selectedItem.lote_serie_id || ""}
                      onChange={(e) =>
                        setSelectedItem((s) => ({
                          ...s,
                          lote_serie_id: e.target.value,
                        }))
                      }
                      className="w-full bg-white/10 p-2 rounded"
                    />
                  ) : (
                    <p>{selectedItem.lote_serie_id || "—"}</p>
                  )}
                </div>

                <div className="col-span-2">
                  <p className="text-sm text-blue-300">Última actualización</p>
                  <p>
                    {new Date(
                      selectedItem.ultima_actualizacion
                    ).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Botón editar/guardar */}
              {isEditing ? (
                <button
                  onClick={handleUpdate}
                  className="mt-5 w-full py-2 bg-blue-500/40 hover:bg-blue-500/60 rounded-xl"
                >
                  Guardar Cambios
                </button>
              ) : null}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PANEL CREAR */}
      <AnimatePresence>
        {createOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 p-6 rounded-2xl bg-gradient-to-b from-[#0c1627]/80 to-[#152843]/80 backdrop-blur-xl border border-white/20 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Agregar Stock</h2>
                <button
                  onClick={closeCreate}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p>Producto</p>
                  <select
                    name="producto_id"
                    value={form.producto_id}
                    onChange={(e) =>
                      setForm({ ...form, producto_id: e.target.value })
                    }
                    className="w-full p-2 rounded bg-white/10"
                  >
                    <option value="">Seleccionar</option>
                    {productosFull.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p>Ubicación</p>
                  <input
                    type="text"
                    value={form.ubicacion_id}
                    onChange={(e) =>
                      setForm({ ...form, ubicacion_id: e.target.value })
                    }
                    className="w-full p-2 rounded bg-white/10"
                  />
                </div>

                <div>
                  <p>Cantidad</p>
                  <input
                    type="number"
                    value={form.cantidad_disponible}
                    onChange={(e) =>
                      setForm({ ...form, cantidad_disponible: e.target.value })
                    }
                    className="w-full p-2 rounded bg-white/10"
                  />
                </div>

                <div>
                  <p>Lote / Serie (opcional)</p>
                  <input
                    type="text"
                    value={form.lote_serie_id}
                    onChange={(e) =>
                      setForm({ ...form, lote_serie_id: e.target.value })
                    }
                    className="w-full p-2 rounded bg-white/10"
                  />
                </div>
              </div>

              <button
                onClick={handleCreate}
                className="mt-5 w-full py-2 bg-blue-500/40 hover:bg-blue-500/60 rounded-xl"
              >
                Guardar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InventarioPage;
