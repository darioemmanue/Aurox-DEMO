import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MovimientosService from "../../API/movimientos.API";
import { ProductService } from "../../API/productos.API";

const MovimientosPage = () => {
  const [movimientos, setMovimientos] = useState([]);
  const [productos, setProductos] = useState({});
  const [panelOpen, setPanelOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // FORMULARIO
  const emptyForm = {
    fecha_movimiento: "",
    usuario_id: null,
    producto_id: "",
    lote_serie_id: "",
    tipo_movimiento: "ENTRADA_COMPRA",
    cantidad_afectada: "",
    ubicacion_origen_id: "",
    ubicacion_destino_id: "",
    referencia_fiscal: "",
    observaciones: "",
  };

  const [form, setForm] = useState(emptyForm);

  // Cargar movimientos + productos
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const movs = await MovimientosService.getAll();
      const prods = await ProductService.getAllProducts({ limit: 99999 });

      const map = {};
      prods.forEach((p) => (map[p.id] = p.nombre));

      setProductos(map);
      setMovimientos(movs);
    } catch (err) {
      console.error("Error cargando:", err);
    }
  };

  // Abrir panel para editar
  const openEditPanel = (item) => {
    setSelectedItem(item);
    setForm({
      ...item,
      fecha_movimiento: item.fecha_movimiento
        ? item.fecha_movimiento.slice(0, 16)
        : "",
    });
    setPanelOpen(true);
  };

  const openCreatePanel = () => {
    setSelectedItem(null);
    setForm(emptyForm);
    setPanelOpen(true);
  };

  const closePanel = () => {
    setPanelOpen(false);
    setSelectedItem(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      if (selectedItem) {
        await MovimientosService.update(selectedItem.id, form);
      } else {
        await MovimientosService.create(form);
      }

      await loadData();
      closePanel();
    } catch (err) {
      console.error("Error guardando movimiento:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar movimiento?")) return;
    try {
      await MovimientosService.delete(id);
      loadData();
    } catch (err) {
      console.error("Error eliminando:", err);
    }
  };

  // CLASES VISUALES
  const cardClass =
    "bg-gradient-to-br from-[#0c1627]/80 to-[#101f35]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl";

  return (
    <div className="p-6 relative min-h-[85vh] text-white">
      <button
        onClick={openCreatePanel}
        className="mb-4 px-5 py-2 bg-green-500/20 hover:bg-green-500/40 border border-green-400/20 rounded-xl transition-all"
      >
        ➕ Nuevo Movimiento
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
                  "Tipo",
                  "Cantidad",
                  "Fecha",
                  "Destino",
                  "Acciones",
                ].map((h) => (
                  <th key={h} className="px-6 py-3 border-b border-white/10">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {movimientos.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.01 }}
                  className="hover:bg-white/10 border-b border-white/5 transition-all cursor-pointer"
                  onDoubleClick={() => openEditPanel(item)}
                >
                  <td className="px-6 py-3">{item.id}</td>

                  <td className="px-6 py-3 text-blue-200 font-semibold">
                    {productos[item.producto_id] || "Desconocido"}
                  </td>

                  <td className="px-6 py-3">{item.tipo_movimiento}</td>

                  <td className="px-6 py-3 text-green-300">
                    {item.cantidad_afectada}
                  </td>

                  <td className="px-6 py-3">
                    {new Date(item.fecha_movimiento).toLocaleString()}
                  </td>

                  <td className="px-6 py-3">{item.ubicacion_destino_id}</td>

                  <td className="px-6 py-3">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-3 py-1 rounded-xl bg-red-500/30 hover:bg-red-500/50 transition"
                    >
                      Borrar
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* PANEL DE CREAR / EDITAR */}
      <AnimatePresence>
        {panelOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 w-full max-w-xl -translate-x-1/2 -translate-y-1/2 p-6 rounded-2xl
              bg-gradient-to-b from-[#0c1627]/80 to-[#152843]/80 backdrop-blur-xl border border-white/20 shadow-2xl text-white"
            >
              {/* HEADER */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  {selectedItem ? "Editar Movimiento" : "Nuevo Movimiento"}
                </h2>
                <button
                  onClick={closePanel}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2">
                <div>
                  <p className="text-blue-300">Producto</p>
                  <select
                    name="producto_id"
                    value={form.producto_id}
                    onChange={handleChange}
                    className="w-full p-2 rounded bg-white/10"
                  >
                    <option value="">Seleccionar</option>
                    {Object.entries(productos).map(([id, nombre]) => (
                      <option key={id} value={id}>
                        {nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="text-blue-300">Tipo Movimiento</p>
                  <select
                    name="tipo_movimiento"
                    value={form.tipo_movimiento}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/10 rounded"
                  >
                    <option value="ENTRADA_COMPRA">Entrada por Compra</option>
                    <option value="SALIDA_VENTA">Salida por Venta</option>
                    <option value="AJUSTE_POSITIVO">Ajuste +</option>
                    <option value="AJUSTE_NEGATIVO">Ajuste -</option>
                  </select>
                </div>

                <div>
                  <p className="text-blue-300">Cantidad</p>
                  <input
                    type="number"
                    name="cantidad_afectada"
                    value={form.cantidad_afectada}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/10 rounded"
                  />
                </div>

                <div>
                  <p className="text-blue-300">Fecha</p>
                  <input
                    type="datetime-local"
                    name="fecha_movimiento"
                    value={form.fecha_movimiento}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/10 rounded"
                  />
                </div>

                <div>
                  <p className="text-blue-300">Destino</p>
                  <input
                    type="text"
                    name="ubicacion_destino_id"
                    value={form.ubicacion_destino_id}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/10 rounded"
                  />
                </div>

                <div>
                  <p className="text-blue-300">Origen</p>
                  <input
                    type="text"
                    name="ubicacion_origen_id"
                    value={form.ubicacion_origen_id}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/10 rounded"
                  />
                </div>

                <div className="col-span-2">
                  <p className="text-blue-300">Referencia Fiscal</p>
                  <input
                    type="text"
                    name="referencia_fiscal"
                    value={form.referencia_fiscal}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/10 rounded"
                  />
                </div>

                <div className="col-span-2">
                  <p className="text-blue-300">Observaciones</p>
                  <textarea
                    name="observaciones"
                    value={form.observaciones}
                    onChange={handleChange}
                    className="w-full p-2 bg-white/10 rounded min-h-[80px]"
                  ></textarea>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="mt-5 w-full py-2 bg-blue-500/40 hover:bg-blue-500/60 rounded-xl"
              >
                Guardar Movimiento
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MovimientosPage;
