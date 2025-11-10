// src/pages/ProveedoresAdmin.jsx
import React, { useState, useEffect, useCallback, useRef } from "react";
import Layout from "../../components/layout/layout.jsx";
import ProveedorService from "../../API/proveedores.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import {
  FiUser,
  FiEdit,
  FiTrash,
  FiPlus,
  FiX,
  FiPhone,
  FiMail,
  FiHash,
  FiCheckCircle,
  FiAlertTriangle,
  FiArchive,
  FiBarChart,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

/**
 * ProveedoresAdmin.jsx
 * UI adaptada exactamente al estilo del AdminProductsPage que subiste.
 *
 * - Vista dual: tabla / tarjetas
 * - Panel glass inferior para crear/editar proveedor (campo-por-campo editable)
 * - Confirm modal elegante
 * - Toast dinámico con estilo verde (éxito) / rojo (error)
 *
 * Reemplazá las importaciones de Layout, ProveedorService y CosmicSearch
 * si tus rutas difieren.
 */

// -----------------------------
// Utils & Initial state
// -----------------------------
const initialProveedorData = {
  nombre_proveedor: "",
  ruc_o_nit: "",
  telefono: "",
  email: "",
  direccion_fiscal: "",
  habilitado: true,
};

function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// Validación simple para formulario de proveedor
function validateProveedor(data) {
  const errors = {};
  let isValid = true;

  if (!data.nombre_proveedor || !data.nombre_proveedor.trim()) {
    errors.nombre_proveedor = "El nombre es obligatorio.";
    isValid = false;
  } else if (data.nombre_proveedor.length > 60) {
    errors.nombre_proveedor = "El nombre no debe exceder 60 caracteres.";
    isValid = false;
  }

  if (!data.ruc_o_nit || !data.ruc_o_nit.trim()) {
    errors.ruc_o_nit = "El RUC/NIT es obligatorio.";
    isValid = false;
  } else if (!/^\d{6,20}$/.test(data.ruc_o_nit.trim())) {
    errors.ruc_o_nit = "RUC/NIT inválido (solo números, 6-20 dígitos).";
    isValid = false;
  }

  if (data.email && !/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = "Email no válido.";
    isValid = false;
  }

  if (data.telefono && !/^[\d+\-() ]{6,25}$/.test(data.telefono)) {
    errors.telefono = "Teléfono inválido.";
    isValid = false;
  }

  if (!data.direccion_fiscal || !data.direccion_fiscal.trim()) {
    errors.direccion_fiscal = "La dirección es obligatoria.";
    isValid = false;
  }

  return { isValid, errors };
}

// -----------------------------
// DynamicToast (igual estilo del TXT)
// -----------------------------
function DynamicToast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onClose(), 2000);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  const isSuccess = message.type === "success";
  const Icon = isSuccess ? FiCheckCircle : FiAlertTriangle;

  const variants = {
    hidden: { x: "100%", opacity: 0, scale: 0.95 },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 230, damping: 25 },
    },
    exit: { x: "100%", opacity: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed top-6 right-6 z-[100] w-full max-w-sm p-4 rounded-xl shadow-2xl text-white backdrop-blur-md"
      style={{
        backgroundColor: "rgba(20, 83, 45, 0.45)",
        border: isSuccess
          ? "1px solid rgba(52,211,153,0.35)"
          : "1px solid rgba(239,68,68,0.25)",
      }}
    >
      <div className="flex items-center gap-3">
        <Icon
          className={`text-2xl ${
            isSuccess ? "text-green-300" : "text-red-300"
          }`}
        />
        <p className="flex-1 font-semibold text-sm">{message.message}</p>
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white transition"
        >
          <FiX className="text-xl" />
        </button>
      </div>
    </motion.div>
  );
}

// -----------------------------
// ConfirmModal
// -----------------------------
function ConfirmModal({ open, title, description, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/60"
        >
          <motion.div
            initial={{ scale: 0.98, y: 6 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 6 }}
            className="bg-white/5 backdrop-blur rounded-xl border border-white/10 p-6 w-full max-w-md text-white"
          >
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-gray-300 mb-4">{description}</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20"
              >
                Cancelar
              </button>
              <button
                onClick={onConfirm}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700"
              >
                Eliminar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// -----------------------------
// EditGlassPanel (campo por campo editable)
// -----------------------------
function EditGlassPanel({
  open,
  onClose,
  formData,
  onChange,
  onSave,
  onDelete,
  selectedProveedor,
  errors,
}) {
  const [editingField, setEditingField] = useState(null);

  useEffect(() => {
    if (!open) setEditingField(null);
  }, [open]);

  if (!open) return null;

  const toggleEdit = (field) =>
    setEditingField((prev) => (prev === field ? null : field));

  const fields = [
    { label: "Nombre", name: "nombre_proveedor", icon: <FiUser /> },
    { label: "RUC/NIT", name: "ruc_o_nit", icon: <FiHash />, type: "tel" },
    { label: "Teléfono", name: "telefono", icon: <FiPhone />, type: "tel" },
    { label: "Email", name: "email", icon: <FiMail />, type: "email" },
    {
      label: "Dirección Fiscal",
      name: "direccion_fiscal",
      icon: <FiUser />,
      isLarge: true,
    },
  ];

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 180 }}
      className="fixed bottom-0 left-0 w-full sm:w-[640px] sm:left-1/2 sm:-translate-x-1/2 bg-white/10 backdrop-blur-2xl rounded-t-2xl shadow-2xl border border-white/20 p-6 z-50 text-white"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FiUser className="text-indigo-400" />
          {formData.nombre_proveedor ||
            (selectedProveedor ? "Editar Proveedor" : "Nuevo Proveedor")}
        </h2>

        <div className="flex items-center gap-2">
          {selectedProveedor && (
            <button
              onClick={() => onDelete(selectedProveedor)}
              className="bg-red-600/70 hover:bg-red-600 px-3 py-2 rounded-xl font-semibold"
            >
              <FiTrash className="inline mr-2" /> Eliminar
            </button>
          )}
          <button
            onClick={onClose}
            className="bg-white/10 hover:bg-white/20 p-2 rounded-full"
          >
            <FiX />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 overflow-y-auto max-h-[60vh] pr-2">
        {fields.map((f) => (
          <div key={f.name} className={f.isLarge ? "col-span-2" : ""}>
            <label
              className={`text-sm flex items-center gap-2 mb-1 ${
                errors[f.name] ? "text-red-400" : "text-indigo-300"
              }`}
            >
              {f.icon} {f.label}
            </label>

            {editingField === f.name ? (
              f.isLarge ? (
                <textarea
                  name={f.name}
                  value={formData[f.name] ?? ""}
                  onChange={onChange}
                  onBlur={() => toggleEdit(null)}
                  autoFocus
                  rows="2"
                  className={`w-full bg-white/20 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400 text-white resize-none ${
                    errors[f.name] ? "border border-red-500" : ""
                  }`}
                />
              ) : (
                <input
                  name={f.name}
                  type={f.type || "text"}
                  value={formData[f.name] ?? ""}
                  onChange={onChange}
                  onBlur={() => toggleEdit(null)}
                  autoFocus
                  className={`w-full bg-white/20 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400 text-white ${
                    errors[f.name] ? "border border-red-500" : ""
                  }`}
                />
              )
            ) : (
              <p
                onClick={() => toggleEdit(f.name)}
                className={`w-full bg-white/10 rounded-lg px-3 py-2 cursor-pointer transition text-white ${
                  errors[f.name]
                    ? "border border-red-500 hover:bg-white/20"
                    : "hover:bg-white/20"
                }`}
              >
                {formData[f.name] && formData[f.name] !== "" ? (
                  formData[f.name]
                ) : (
                  <span className="text-white/50">Click para editar...</span>
                )}
              </p>
            )}

            {errors[f.name] && (
              <p className="text-red-400 text-xs mt-1">{errors[f.name]}</p>
            )}
          </div>
        ))}
      </div>

      <label className="flex items-center gap-2 text-sm text-indigo-300 mb-3">
        <input
          type="checkbox"
          name="habilitado"
          checked={!!formData.habilitado}
          onChange={onChange}
          className="accent-indigo-500"
        />
        Habilitado
      </label>

      <div className="flex justify-end w-full mt-4">
        <button
          onClick={onSave}
          className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-xl font-semibold"
        >
          <FiEdit className="inline mr-2" />{" "}
          {selectedProveedor ? "Guardar Cambios" : "Crear Proveedor"}
        </button>
      </div>
    </motion.div>
  );
}

// -----------------------------
// StatusBadge & SkeletonRow
// -----------------------------
function StatusBadge({ habilitado }) {
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
        habilitado
          ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/50"
          : "bg-red-600/20 text-red-300 border border-red-500/50"
      }`}
    >
      {habilitado ? "Activo" : "Inactivo"}
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="p-3">
        <div className="h-4 bg-white/10 rounded w-20" />
      </td>
      <td className="p-3">
        <div className="h-4 bg-white/10 rounded w-48" />
      </td>
      <td className="p-3">
        <div className="h-4 bg-white/10 rounded w-20" />
      </td>
      <td className="p-3">
        <div className="h-4 bg-white/10 rounded w-12" />
      </td>
      <td className="p-3">
        <div className="h-4 bg-white/10 rounded w-20" />
      </td>
      <td className="p-3">
        <div className="h-4 bg-white/10 rounded w-20" />
      </td>
    </tr>
  );
}

// -----------------------------
// Hook principal: useProveedorManagement
// -----------------------------
function useProveedorManagement() {
  const [proveedores, setProveedores] = useState([]);
  const [selectedProveedor, setSelectedProveedor] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [formData, setFormData] = useState(initialProveedorData);
  const [formErrors, setFormErrors] = useState({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const searchRef = useRef("");

  const loadProveedores = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchRef.current.trim() !== "")
        params.search = searchRef.current.trim();
      const res = await ProveedorService.getAll(params);
      // Acomodar según tu API: puede devolver array directo o {rows: []}
      let loaded = [];
      if (Array.isArray(res)) loaded = res;
      else if (res?.rows) loaded = res.rows;
      else if (res?.data?.rows) loaded = res.data.rows;
      setProveedores(loaded);
    } catch (e) {
      console.error("Error cargando proveedores:", e);
      setStatusMessage({
        type: "error",
        message: "Error al cargar proveedores.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProveedores();
  }, [loadProveedores]);

  const debouncedSearch = useRef(
    debounce((q) => {
      searchRef.current = q;
      loadProveedores();
    }, 400)
  ).current;

  const handleSearchChange = (q) => {
    setSearch(q);
    debouncedSearch(q);
  };

  const handleRowDoubleClick = (p) => {
    setSelectedProveedor(p);
    setFormData({
      nombre_proveedor: p.nombre_proveedor ?? "",
      ruc_o_nit: p.ruc_o_nit ?? "",
      telefono: p.telefono ?? "",
      email: p.email ?? "",
      direccion_fiscal: p.direccion_fiscal ?? "",
      habilitado: typeof p.habilitado === "boolean" ? p.habilitado : true,
    });
    setFormErrors({});
    setIsEditing(true);
  };

  const handleAddProveedor = () => {
    setSelectedProveedor(null);
    setFormData(initialProveedorData);
    setFormErrors({});
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newVal = value;
    if (type === "checkbox") newVal = checked;
    if (name === "ruc_o_nit") newVal = value.replace(/\D/g, "").slice(0, 20);
    if (name === "telefono") newVal = value.slice(0, 25);
    if (name === "nombre_proveedor") newVal = value.slice(0, 60);
    setFormData((prev) => ({ ...prev, [name]: newVal }));
    if (formErrors[name])
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSave = async () => {
    setFormErrors({});
    const v = validateProveedor(formData);
    if (!v.isValid) {
      setFormErrors(v.errors);
      setStatusMessage({
        type: "error",
        message: "¡Ups! Revisa los campos con error.",
      });
      return;
    }

    try {
      if (selectedProveedor?.id) {
        await ProveedorService.update(selectedProveedor.id, formData);
        setStatusMessage({
          type: "success",
          message: "Proveedor actualizado con éxito.",
        });
      } else {
        await ProveedorService.create(formData);
        setStatusMessage({
          type: "success",
          message: "Proveedor creado con éxito.",
        });
      }
      setIsEditing(false);
      loadProveedores();
    } catch (e) {
      console.error("Error guardando proveedor:", e);
      const msg =
        e?.response?.data?.message || e?.message || "Error al guardar.";
      setStatusMessage({ type: "error", message: `Fallo al guardar: ${msg}` });
    }
  };

  const handleDelete = async (p) => {
    try {
      await ProveedorService.delete(p.id);
      setStatusMessage({
        type: "success",
        message: `Proveedor "${p.nombre_proveedor}" eliminado.`,
      });
      loadProveedores();
      setIsEditing(false);
    } catch (e) {
      console.error("Error eliminando proveedor:", e);
      setStatusMessage({
        type: "error",
        message: "Error al eliminar proveedor.",
      });
    }
  };

  const handleCloseToast = () => setStatusMessage(null);

  return {
    proveedores,
    selectedProveedor,
    formData,
    formErrors,
    handleChange,
    handleSave,
    handleRowDoubleClick,
    handleAddProveedor,
    handleDelete,
    handleSearchChange,
    search,
    isEditing,
    setIsEditing,
    statusMessage,
    handleCloseToast,
    loading,
  };
}

// -----------------------------
// Componente principal
// -----------------------------
export default function ProveedoresAdmin() {
  const {
    proveedores,
    selectedProveedor,
    formData,
    formErrors,
    handleChange,
    handleSave,
    handleRowDoubleClick,
    handleAddProveedor,
    handleDelete,
    handleSearchChange,
    search,
    isEditing,
    setIsEditing,
    statusMessage,
    handleCloseToast,
    loading,
  } = useProveedorManagement();

  const [viewMode, setViewMode] = useState("table");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [toDeleteProveedor, setToDeleteProveedor] = useState(null);

  const confirmDelete = (p) => {
    setToDeleteProveedor(p);
    setDeleteModalOpen(true);
  };

  const doDeleteConfirmed = async () => {
    setDeleteModalOpen(false);
    setIsEditing(false);
    if (toDeleteProveedor) {
      await handleDelete(toDeleteProveedor);
      setToDeleteProveedor(null);
    }
  };

  return (
    <Layout>
      <div className="relative min-h-screen text-white overflow-hidden rounded-2xl shadow-xl">
        {/* Fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/fondo-login4.jpg')" }}
        />
        <div className="absolute inset-0 backdrop-blur-md backdrop-brightness-120" />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/10">
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
              <FiUser className="text-indigo-400" /> Administración de
              Proveedores
            </h1>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
              <div className="flex-1 min-w-[200px] max-w-xs">
                <CosmicSearch
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onSearch={(val) => handleSearchChange(val)}
                />
              </div>

              <button
                onClick={() =>
                  setViewMode(viewMode === "table" ? "cards" : "table")
                }
                className="bg-white/10 hover:bg-white/20 p-2 rounded-xl shadow-md transition h-11 flex items-center justify-center font-semibold"
                title={`Cambiar a vista de ${
                  viewMode === "table" ? "tarjetas" : "tabla"
                }`}
              >
                {viewMode === "table" ? (
                  <FiArchive className="text-lg" />
                ) : (
                  <FiBarChart className="text-lg" />
                )}
              </button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddProveedor}
                className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2 px-4 py-2 rounded-xl shadow-lg font-bold text-white transition h-11"
              >
                <FiPlus className="text-lg" /> Nuevo
              </motion.button>
            </div>
          </header>

          {/* Contenedor lista / tarjetas */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden border border-white/20 shadow-2xl">
            {viewMode === "table" ? (
              <div className="max-h-[60vh] overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-white/10 backdrop-blur-sm border-b border-white/20">
                    <tr className="text-indigo-300 uppercase text-sm font-bold">
                      <th className="p-3">ID</th>
                      <th className="p-3">Nombre</th>
                      <th className="p-3">RUC/NIT</th>
                      <th className="p-3">Teléfono</th>
                      <th className="p-3">Estado</th>
                      <th className="p-3">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading ? (
                      [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
                    ) : proveedores.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="text-center p-8 text-white/70 text-lg"
                        >
                          <FiUser className="inline text-4xl mb-2 text-white/30" />
                          <p>No se encontraron proveedores.</p>
                        </td>
                      </tr>
                    ) : (
                      proveedores.map((p) => (
                        <tr
                          key={p.id}
                          className="hover:bg-white/5 cursor-pointer transition"
                          onDoubleClick={() => handleRowDoubleClick(p)}
                        >
                          <td className="p-3 font-mono text-xs">{p.id}</td>
                          <td className="p-3 font-semibold">
                            {p.nombre_proveedor}
                          </td>
                          <td className="p-3 text-white/60 font-semibold">
                            {p.ruc_o_nit}
                          </td>
                          <td className="p-3">{p.telefono || "N/A"}</td>
                          <td className="p-3">
                            <StatusBadge habilitado={p.habilitado} />
                          </td>

                          <td className="p-3 flex gap-2">
                            <button
                              onClick={() => handleRowDoubleClick(p)}
                              className="px-3 py-1 bg-indigo-600/70 hover:bg-indigo-600 rounded-lg transition"
                              title="Editar"
                            >
                              <FiEdit />
                            </button>

                            <button
                              onClick={() => confirmDelete(p)}
                              className="px-3 py-1 bg-red-600/70 hover:bg-red-600 rounded-lg transition"
                              title="Eliminar"
                            >
                              <FiTrash />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {proveedores.length === 0 ? (
                  <div className="col-span-full text-center p-8 text-white/70 text-lg">
                    <FiUser className="inline text-4xl mb-2 text-white/30" />
                    <p>No se encontraron proveedores.</p>
                  </div>
                ) : (
                  proveedores.map((p) => (
                    <div
                      key={p.id}
                      onDoubleClick={() => handleRowDoubleClick(p)}
                      className="bg-white/10 p-4 rounded-xl border border-white/20 hover:bg-white/20 transition cursor-pointer shadow-md"
                    >
                      <h3 className="font-bold text-xl mb-1 flex items-center justify-between">
                        {p.nombre_proveedor}
                        <span className="text-sm font-mono text-white/50">
                          {p.ruc_o_nit}
                        </span>
                      </h3>
                      <p className="text-white/60 text-sm mb-3 h-10 overflow-hidden">
                        {p.direccion_fiscal}
                      </p>
                      <div className="flex justify-between items-center mt-4 border-t border-white/10 pt-3">
                        <p className="text-white/60 font-medium text-sm">
                          {p.telefono || "N/A"}
                        </p>
                        <StatusBadge habilitado={p.habilitado} />
                      </div>

                      <div className="flex justify-end gap-2 mt-4">
                        <button
                          onClick={() => handleRowDoubleClick(p)}
                          className="p-2 bg-indigo-600/70 hover:bg-indigo-600 rounded-lg transition"
                          title="Editar"
                        >
                          <FiEdit />
                        </button>

                        <button
                          onClick={() => confirmDelete(p)}
                          className="p-2 bg-red-600/70 hover:bg-red-600 rounded-lg transition"
                          title="Eliminar"
                        >
                          <FiTrash />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal eliminar */}
      <ConfirmModal
        open={deleteModalOpen}
        title="Eliminar Proveedor"
        description={`¿Estás seguro de borrar el proveedor "${toDeleteProveedor?.nombre_proveedor}"? Esta acción no se puede deshacer.`}
        onConfirm={doDeleteConfirmed}
        onCancel={() => setDeleteModalOpen(false)}
      />

      {/* Panel Glass de Edición/Creación */}
      <AnimatePresence>
        {isEditing && (
          <EditGlassPanel
            open={isEditing}
            onClose={() => setIsEditing(false)}
            formData={formData}
            onChange={handleChange}
            onSave={handleSave}
            onDelete={confirmDelete}
            selectedProveedor={selectedProveedor}
            errors={formErrors}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {statusMessage && (
          <DynamicToast message={statusMessage} onClose={handleCloseToast} />
        )}
      </AnimatePresence>
    </Layout>
  );
}
