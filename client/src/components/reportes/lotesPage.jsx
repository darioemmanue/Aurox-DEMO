import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LotesService from "../../API/lote.API";
import { ProductService } from "../../API/productos.API";

const LotesPage = () => {
  const [lotes, setLotes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [panelOpen, setPanelOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    producto_id: "",
    numero_lote_serie: "",
    fecha_vencimiento: "",
    costo_lote: "",
    cantidad_actual: "",
    ubicacion_id: "",
  });

  // Cargar datos
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const lot = await LotesService.getAll({ limit: 9999 });
      const prods = await ProductService.getAllProducts({ limit: 9999 });

      setLotes(lot);
      setProductos(prods);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const openCreate = () => {
    setIsEditing(false);
    setForm({
      producto_id: "",
      numero_lote_serie: "",
      fecha_vencimiento: "",
      costo_lote: "",
      cantidad_actual: "",
      ubicacion_id: "",
    });
    setPanelOpen(true);
  };

  const openEdit = (lote) => {
    setIsEditing(true);
    setForm(lote);
    setPanelOpen(true);
  };

  const closePanel = () => setPanelOpen(false);

  const save = async () => {
    try {
      if (isEditing) {
        await LotesService.update(form.id, form);
      } else {
        await LotesService.create(form);
      }
      loadData();
      closePanel();
    } catch (err) {
      console.error("Error guardando lote:", err);
    }
  };

  const remove = async (id) => {
    if (!confirm("¿Eliminar lote?")) return;
    await LotesService.delete(id);
    loadData();
  };

  const cardClass =
    "bg-gradient-to-br from-[#0c1627]/80 to-[#101f35]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl";

  const getProductoName = (id) =>
    productos.find((p) => p.id === id)?.nombre || "—";

  return (
    <div className="p-6 text-white">
      <button
        onClick={openCreate}
        className="mb-4 px-5 py-2 bg-green-500/20 hover:bg-green-500/40 
        border border-green-400/20 rounded-xl transition-all"
      >
        ➕ Nuevo Lote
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
                  "N° Lote",
                  "Vencimiento",
                  "Costo",
                  "Cantidad",
                  "Ubicación",
                  "Acciones",
                ].map((h) => (
                  <th key={h} className="px-6 py-3 border-b border-white/10">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {lotes.map((l, i) => (
                <motion.tr
                  key={l.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="hover:bg-white/10 border-b border-white/5 transition-all"
                >
                  <td className="px-6 py-3">{l.id}</td>
                  <td className="px-6 py-3 text-blue-200 font-semibold">
                    {getProductoName(l.producto_id)}
                  </td>
                  <td className="px-6 py-3">{l.numero_lote_serie}</td>
                  <td className="px-6 py-3">{l.fecha_vencimiento}</td>
                  <td className="px-6 py-3">${l.costo_lote}</td>
                  <td className="px-6 py-3">{l.cantidad_actual}</td>
                  <td className="px-6 py-3">{l.ubicacion_id}</td>

                  <td className="px-6 py-3">
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={() => openEdit(l)}
                        className="px-3 py-1 rounded-xl bg-blue-500/30 hover:bg-blue-500/50 transition"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => remove(l.id)}
                        className="px-3 py-1 rounded-xl bg-red-500/30 hover:bg-red-500/50 transition"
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

      {/* PANEL DE CREAR/EDITAR */}
      <AnimatePresence>
        {panelOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 w-full max-w-lg 
              -translate-x-1/2 -translate-y-1/2 p-6 rounded-2xl 
              bg-gradient-to-b from-[#0c1627]/80 to-[#152843]/80 
              backdrop-blur-xl border border-white/20 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  {isEditing ? "Editar Lote" : "Nuevo Lote"}
                </h2>
                <button
                  onClick={closePanel}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <p>Producto</p>
                  <select
                    className="w-full p-2 bg-white/10 rounded"
                    value={form.producto_id}
                    onChange={(e) =>
                      setForm({ ...form, producto_id: e.target.value })
                    }
                  >
                    <option value="">Seleccionar</option>
                    {productos.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p>N° Lote</p>
                  <input
                    className="w-full p-2 bg-white/10 rounded"
                    value={form.numero_lote_serie}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        numero_lote_serie: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <p>Vencimiento</p>
                  <input
                    type="date"
                    className="w-full p-2 bg-white/10 rounded"
                    value={form.fecha_vencimiento}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        fecha_vencimiento: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <p>Costo</p>
                  <input
                    type="number"
                    className="w-full p-2 bg-white/10 rounded"
                    value={form.costo_lote}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        costo_lote: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <p>Cantidad</p>
                  <input
                    type="number"
                    className="w-full p-2 bg-white/10 rounded"
                    value={form.cantidad_actual}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        cantidad_actual: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="col-span-2">
                  <p>Ubicación</p>
                  <input
                    type="number"
                    className="w-full p-2 bg-white/10 rounded"
                    value={form.ubicacion_id}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        ubicacion_id: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <button
                onClick={save}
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

export default LotesPage;
