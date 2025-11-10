// ========================================================
// 📦 FILE: src/pages/AdminProductsPage.jsx
// ✅ Versión con notificacion dinamica (blur verde), centrado y profesional
// ========================================================

import React, { useState, useEffect, useCallback, useRef } from "react";
import Layout from "../../components/Layout/Layout";
import { ProductService } from "../../API/productos.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import {
  FiPackage,
  FiEdit,
  FiTrash,
  FiPlus,
  FiX,
  FiTag,
  FiDollarSign,
  FiArchive,
  FiBarChart,
  FiChevronLeft,
  FiChevronRight,
  FiArrowUp,
  FiArrowDown,
  FiCheckCircle, // Icono para éxito
  FiAlertTriangle, // Icono para error
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

// =====================================================
// Config & Utils
// =====================================================

const initialProductData = {
  sku: "",
  nombre: "",
  descripcion: "",
  codigo_barras: "",
  unidad_medida_id: "",
  categoria_id: "",
  precio_venta: "",
  costo: "",
  stock_minimo: "",
  habilitado: true,
};

const unidadOptions = [
  { value: "", label: "Seleccione unidad" },
  { value: "1", label: "Unidad" },
  { value: "2", label: "Paquete" },
];

const categoriaOptionsStatic = [
  { value: "", label: "Todas" },
  { value: "1", label: "Paquetes" },
  { value: "2", label: "Alojamiento" },
];

function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

/**
 * Valida los datos del formulario.
 * @param {object} data - Los datos del producto a validar.
 * @param {object[]} existingBarcodes - Array de códigos de barras existentes para verificar unicidad.
 * @param {string|number} currentProductId - ID del producto actual (para edición).
 * @returns {object} { isValid: boolean, errors: object }
 */
const validateProduct = (
  data,
  existingBarcodes = [],
  currentProductId = null
) => {
  const errors = {};
  let isValid = true;

  // ... (Las validaciones se mantienen igual)
  if (!data.sku.trim()) {
    errors.sku = "El SKU es obligatorio.";
    isValid = false;
  } else if (data.sku.length > 20) {
    errors.sku = "El SKU no debe exceder los 20 caracteres.";
    isValid = false;
  }

  if (!data.nombre.trim()) {
    errors.nombre = "El Nombre es obligatorio.";
    isValid = false;
  } else if (data.nombre.length > 20) {
    errors.nombre = "El Nombre no debe exceder los 20 caracteres.";
    isValid = false;
  }

  if (data.codigo_barras.trim()) {
    const barcode = data.codigo_barras.trim();
    if (!/^\d{13}$/.test(barcode)) {
      errors.codigo_barras = "Debe tener 13 dígitos numéricos.";
      isValid = false;
    } else {
      const isDuplicate = existingBarcodes.some(
        (p) => p.codigo_barras === barcode && p.id !== currentProductId
      );
      if (isDuplicate) {
        errors.codigo_barras = "Este código de barras ya existe.";
        isValid = false;
      }
    }
  } else {
    errors.codigo_barras = "El código de barras es obligatorio.";
    isValid = false;
  }

  const precioVenta = Number(data.precio_venta);
  if (isNaN(precioVenta) || precioVenta < 0) {
    errors.precio_venta = "Precio de venta inválido o negativo.";
    isValid = false;
  } else if (data.precio_venta === "") {
    errors.precio_venta = "El precio de venta es obligatorio.";
    isValid = false;
  }

  const costo = Number(data.costo);
  if (isNaN(costo) || costo < 0) {
    errors.costo = "Costo inválido o negativo.";
    isValid = false;
  } else if (data.costo === "") {
    errors.costo = "El costo es obligatorio.";
    isValid = false;
  }

  const stockMinimo = Number(data.stock_minimo);
  if (isNaN(stockMinimo) || stockMinimo < 0) {
    errors.stock_minimo = "Stock mínimo inválido o negativo.";
    isValid = false;
  } else if (data.stock_minimo === "") {
    errors.stock_minimo = "El stock mínimo es obligatorio.";
    isValid = false;
  }

  if (!data.unidad_medida_id) {
    errors.unidad_medida_id = "Debe seleccionar una unidad de medida.";
    isValid = false;
  }
  if (!data.categoria_id) {
    errors.categoria_id = "Debe seleccionar una categoría.";
    isValid = false;
  }

  if (!data.descripcion.trim()) {
    errors.descripcion = "La descripción es obligatoria.";
    isValid = false;
  }

  return { isValid, errors };
};

// =====================================================
// Componente de Notificación Dinámica (Toast)
// =====================================================

/**
 * Notificación dinámica de éxito/error con animación y auto-cierre.
 * @param {object} props
 * @param {object} props.message - { type: 'success' | 'error', message: string }
 * @param {function} props.onClose - Función para cerrar el toast.
 */
function DynamicToast({ message, onClose }) {
  useEffect(() => {
    // Auto-cierre después de 2 segundos (2000 ms)
    const timer = setTimeout(() => {
      onClose();
    }, 2000); // 2 segundos, como solicitaste

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const isSuccess = message.type === "success";
  const bgColor = isSuccess
    ? "bg-green-600/30 border-green-500/50"
    : "bg-red-600/30 border-red-500/50";
  const Icon = isSuccess ? FiCheckCircle : FiAlertTriangle;

  const animationVariants = {
    // Entra de derecha a izquierda
    hidden: { x: "100%", opacity: 0, scale: 0.8 },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 200, damping: 25 },
    },
    // Sale de izquierda a derecha
    exit: {
      x: "100%",
      opacity: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={animationVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      // Posición arriba a la derecha
      className="fixed top-6 right-6 z-[100] w-full max-w-sm p-4 rounded-xl shadow-2xl text-white backdrop-blur-md"
      style={{
        backgroundColor: "rgba(20, 83, 45, 0.5)", // Un verde más profundo y semi-transparente
        border: "1px solid rgba(52, 211, 153, 0.4)", // Borde verde claro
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

// =====================================================
// Aux Components
// =====================================================

function StatusBadge({ habilitado }) {
  // ... (Sin cambios)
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
  // ... (Sin cambios)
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

// =====================================================
// Modal Confirmación
// =====================================================

function ConfirmModal({ open, title, description, onConfirm, onCancel }) {
  // ... (Sin cambios)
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
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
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

// =====================================================
// Panel Glass de edición
// =====================================================

function EditGlassPanel({
  open,
  onClose,
  formData,
  onChange,
  onSave,
  onDelete,
  selectedProduct,
  unidadOptionsProp = unidadOptions,
  categoriaOptionsProp = categoriaOptionsStatic,
  errors,
}) {
  const [editingField, setEditingField] = useState(null);

  useEffect(() => {
    if (!open) setEditingField(null);
  }, [open]);

  if (!open) return null;

  const toggleEdit = (field) =>
    setEditingField((prev) => (prev === field ? null : field));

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
          <FiPackage className="text-indigo-400" />{" "}
          {formData.nombre ||
            (selectedProduct ? "Editar Producto" : "Nuevo Producto")}
        </h2>

        <div className="flex items-center gap-2">
          {selectedProduct && (
            <button
              onClick={() => onDelete(selectedProduct)}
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

      {/* Campos */}
      <div className="grid grid-cols-2 gap-4 mb-4 overflow-y-auto max-h-[70vh] pr-2">
        {" "}
        {/* Agregado scroll para móviles */}
        {[
          { label: "SKU", name: "sku", icon: <FiBarChart /> },
          { label: "Nombre", name: "nombre", icon: <FiTag /> },
          {
            label: "Descripción",
            name: "descripcion",
            icon: <FiPackage />,
            isLarge: true,
          },
          {
            label: "Código de Barras",
            name: "codigo_barras",
            icon: <FiBarChart />,
            type: "tel",
          },
          {
            label: "Unidad",
            name: "unidad_medida_id",
            type: "select",
            options: unidadOptionsProp,
          },
          {
            label: "Categoría",
            name: "categoria_id",
            type: "select",
            options: categoriaOptionsProp,
          },
          {
            label: "Precio Venta",
            name: "precio_venta",
            icon: <FiDollarSign />,
            type: "number",
          },
          {
            label: "Costo",
            name: "costo",
            icon: <FiDollarSign />,
            type: "number",
          },
          {
            label: "Stock Mínimo",
            name: "stock_minimo",
            icon: <FiArchive />,
            type: "number",
          },
        ].map((f) => (
          <div key={f.name} className={f.isLarge ? "col-span-2" : ""}>
            <label
              className={`text-sm flex items-center gap-2 mb-1 ${
                errors[f.name] ? "text-red-400" : "text-indigo-300"
              }`}
            >
              {f.icon ?? null} {f.label}
            </label>

            {editingField === f.name ? (
              f.type === "select" ? (
                <select
                  name={f.name}
                  value={formData[f.name] ?? ""}
                  onChange={onChange}
                  onBlur={() => toggleEdit(null)}
                  autoFocus
                  className={`w-full bg-white/20 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400 text-white ${
                    errors[f.name] ? "border border-red-500" : ""
                  }`}
                >
                  {f.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : f.name === "descripcion" ? (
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
                  maxLength={
                    ["sku", "nombre"].includes(f.name)
                      ? 20
                      : f.name === "codigo_barras"
                      ? 13
                      : undefined
                  }
                  onKeyPress={(e) => {
                    if (f.type === "number" || f.type === "tel") {
                      if (!/[0-9]|\./.test(e.key) && f.type === "number") {
                        e.preventDefault();
                      } else if (!/[0-9]/.test(e.key) && f.type === "tel") {
                        e.preventDefault();
                      }
                    }
                  }}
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
                {f.type === "select" ? (
                  f.options?.find((o) => o.value == formData[f.name])
                    ?.label ?? (
                    <span className="text-white/50">Click para editar...</span>
                  )
                ) : formData[f.name] !== "" &&
                  formData[f.name] !== undefined ? (
                  ["precio_venta", "costo"].includes(f.name) ? (
                    `$ ${formData[f.name]}`
                  ) : (
                    formData[f.name]
                  )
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
          {selectedProduct ? "Guardar Cambios" : "Crear Producto"}
        </button>
      </div>
    </motion.div>
  );
}

// =====================================================
// Hook principal
// =====================================================

function useProductManagement() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  // Modificado: statusMessage ahora también gestiona la visibilidad del Toast
  const [statusMessage, setStatusMessage] = useState(null);
  const [formData, setFormData] = useState(initialProductData);
  const [formErrors, setFormErrors] = useState({});

  const [search, setSearch] = useState("");

  const page = 1;
  const limit = 1000;
  const totalPages = 1;

  const searchRef = useRef("");

  const loadProducts = useCallback(async () => {
    try {
      const params = {};
      if (searchRef.current.trim() !== "")
        params.search = searchRef.current.trim();

      const res = await ProductService.getAllProducts({ limit: 9999 });

      let loadedProducts = [];
      if (res?.rows) loadedProducts = res.rows;
      else if (Array.isArray(res)) loadedProducts = res;
      else if (res?.data?.products) loadedProducts = res.data.products;

      setProducts(loadedProducts);
    } catch (e) {
      console.error(e);
      setStatusMessage({
        type: "error",
        message: "Error al cargar productos.",
      });
    }
  }, []);

  const debouncedSearch = useRef(
    debounce((q) => {
      searchRef.current = q;
      loadProducts();
    }, 450)
  ).current;

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleSearchChange = (q) => {
    setSearch(q);
    debouncedSearch(q);
  };

  const handleRowDoubleClick = (p) => {
    setSelectedProduct(p);
    setFormData({
      sku: p.sku ?? "",
      nombre: p.nombre ?? "",
      descripcion: p.descripcion ?? "",
      codigo_barras: p.codigo_barras ?? "",
      unidad_medida_id: String(p.unidad_medida_id ?? ""),
      categoria_id: String(p.categoria_id ?? ""),
      precio_venta: p.precio_venta ?? "",
      costo: p.costo ?? "",
      stock_minimo: p.stock_minimo ?? "",
      habilitado: typeof p.habilitado === "boolean" ? p.habilitado : true,
    });
    setFormErrors({});
    setIsEditing(true);
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setFormData(initialProductData);
    setFormErrors({});
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    let newValue = value;
    if (type === "checkbox") {
      newValue = checked;
    } else if (name === "codigo_barras") {
      newValue = value.replace(/\D/g, "").slice(0, 13);
    } else if (name === "sku" || name === "nombre") {
      newValue = value.slice(0, 20);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSave = async () => {
    setFormErrors({});

    const existingBarcodes = products.map((p) => ({
      id: p.id,
      codigo_barras: p.codigo_barras,
    }));
    const currentProductId = selectedProduct?.id;

    const validationResult = validateProduct(
      formData,
      existingBarcodes,
      currentProductId
    );

    if (!validationResult.isValid) {
      setFormErrors(validationResult.errors);
      setStatusMessage({
        type: "error",
        message: "¡Ups! Revisa los campos con error.",
      });
      return;
    }

    try {
      const body = {
        ...formData,
        precio_venta: Number(Number(formData.precio_venta || 0).toFixed(2)),
        costo: Number(Number(formData.costo || 0).toFixed(2)),
        stock_minimo: Math.max(0, parseInt(formData.stock_minimo || 0)),
        unidad_medida_id: Number(formData.unidad_medida_id),
        categoria_id: Number(formData.categoria_id),
      };

      Object.keys(body).forEach(
        (key) => body[key] === undefined && delete body[key]
      );

      if (selectedProduct?.id) {
        await ProductService.updateProduct(selectedProduct.id, body);
        setStatusMessage({
          type: "success",
          message: "✅ Producto actualizado con éxito.",
        });
      } else {
        await ProductService.createProduct(body);
        setStatusMessage({
          type: "success",
          message: "✨ Producto creado con éxito.",
        });
      }

      setIsEditing(false);
      loadProducts();
    } catch (e) {
      console.error("Error al guardar producto:", e.response?.data || e);
      const errorMessage =
        e.response?.data?.message ||
        e.message ||
        "Error desconocido al guardar.";
      setStatusMessage({
        type: "error",
        message: `❌ Fallo al guardar: ${errorMessage}`,
      });
    }
  };

  const handleDelete = async (p) => {
    try {
      await ProductService.deleteProduct(p.id);
      loadProducts();
      setIsEditing(false);
      setStatusMessage({
        type: "success",
        message: "🗑️ Producto eliminado con éxito.",
      });
    } catch (e) {
      console.error(e);
      setStatusMessage({
        type: "error",
        message: "❌ Error al eliminar producto.",
      });
    }
  };

  // Función para cerrar el toast
  const handleCloseToast = () => setStatusMessage(null);

  return {
    products,
    selectedProduct,
    formData,
    formErrors,
    handleChange,
    handleSave,
    handleRowDoubleClick,
    handleAddProduct,
    handleDelete,
    handleSearchChange,
    search,
    isEditing,
    setIsEditing,
    statusMessage,
    handleCloseToast, // Exportar la función para cerrar el toast
    loading: false,
    page,
    totalPages,
  };
}

// =====================================================
// Página principal
// =====================================================

export default function AdminProductsPage() {
  const {
    products,
    selectedProduct,
    formData,
    formErrors,
    handleChange,
    handleSave,
    handleRowDoubleClick,
    handleAddProduct,
    handleDelete,
    handleSearchChange,
    search,
    isEditing,
    setIsEditing,
    statusMessage,
    handleCloseToast, // Recibir la función para cerrar el toast
    loading,
    page,
    totalPages,
  } = useProductManagement();

  const [viewMode, setViewMode] = useState("table");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [toDeleteProduct, setToDeleteProduct] = useState(null);

  // Removido useEffect para manejar setTimeout, ahora lo maneja DynamicToast

  const confirmDelete = (p) => {
    setToDeleteProduct(p);
    setDeleteModalOpen(true);
  };

  const doDeleteConfirmed = async () => {
    setDeleteModalOpen(false);
    setIsEditing(false);
    if (toDeleteProduct) {
      await handleDelete(toDeleteProduct);
      setToDeleteProduct(null);
    }
  };

  return (
    <Layout>
      <div className="relative min-h-screen text-white overflow-hidden rounded-2xl shadow-xl">
        {/* Fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/fondo-login4.jpg)" }}
        />
        <div className="absolute inset-0 backdrop-blur-md backdrop-brightness-120" />{" "}
        {/* Blur más fuerte */}
        <div className="absolute inset-0 bg-black/40" />
        {/* Content - Centrado y con padding vertical profesional */}
        <div className="relative z-10 py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Encabezado Profesional */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/10">
            {/* Título */}
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
              <FiPackage className="text-indigo-400" /> Administración de
              Productos
            </h1>

            {/* Barra de Herramientas (Búsqueda y Botones) */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
              {/* Buscador */}
              <div className="flex-1 min-w-[200px] max-w-xs">
                <CosmicSearch
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onSearch={(val) => handleSearchChange(val)}
                />
              </div>

              {/* Botón vista tabla/tarjetas */}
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

              {/* Botón agregar */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddProduct}
                className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2 px-4 py-2 rounded-xl shadow-lg font-bold text-white transition h-11"
              >
                <FiPlus className="text-lg" /> Nuevo
              </motion.button>
            </div>
          </header>

          {/* LISTA (Tabla/Tarjetas) */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden border border-white/20 shadow-2xl">
            {viewMode === "table" ? (
              <div className="max-h-[60vh] overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-white/10 backdrop-blur-sm border-b border-white/20">
                    <tr className="text-indigo-300 uppercase text-sm font-bold">
                      <th className="p-3">ID</th>
                      <th className="p-3">Nombre</th>
                      <th className="p-3">Precio</th>
                      <th className="p-3">Stock Min.</th>
                      <th className="p-3">Estado</th>
                      <th className="p-3">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading ? (
                      [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
                    ) : products.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="text-center p-8 text-white/70 text-lg"
                        >
                          <FiPackage className="inline text-4xl mb-2 text-white/30" />
                          <p>No se encontraron productos.</p>
                        </td>
                      </tr>
                    ) : (
                      products.map((p) => (
                        <tr
                          key={p.id}
                          className="hover:bg-white/5 cursor-pointer transition"
                          onDoubleClick={() => handleRowDoubleClick(p)}
                        >
                          <td className="p-3 font-mono text-xs">{p.id}</td>
                          <td className="p-3 font-semibold">{p.nombre}</td>
                          <td className="p-3 text-green-300 font-semibold">
                            $ {p.precio_venta}
                          </td>
                          <td className="p-3">{p.stock_minimo}</td>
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
                {products.length === 0 ? (
                  <div className="col-span-full text-center p-8 text-white/70 text-lg">
                    <FiPackage className="inline text-4xl mb-2 text-white/30" />
                    <p>No se encontraron productos.</p>
                  </div>
                ) : (
                  products.map((p) => (
                    <div
                      key={p.id}
                      onDoubleClick={() => handleRowDoubleClick(p)}
                      className="bg-white/10 p-4 rounded-xl border border-white/20 hover:bg-white/20 transition cursor-pointer shadow-md"
                    >
                      <h3 className="font-bold text-xl mb-1 flex items-center justify-between">
                        {p.nombre}
                        <span className="text-sm font-mono text-white/50">
                          {p.sku}
                        </span>
                      </h3>
                      <p className="text-white/60 text-sm mb-3 h-10 overflow-hidden">
                        {p.descripcion}
                      </p>
                      <div className="flex justify-between items-center mt-4 border-t border-white/10 pt-3">
                        <p className="text-green-300 font-bold text-lg">
                          $ {p.precio_venta}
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
        title="Eliminar Producto"
        description="¿Estás seguro de borrar este producto? Esta acción no se puede deshacer."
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
            selectedProduct={selectedProduct}
            errors={formErrors}
          />
        )}
      </AnimatePresence>

      {/* Notificación Dinámica (Toast) */}
      <AnimatePresence>
        {statusMessage && (
          <DynamicToast message={statusMessage} onClose={handleCloseToast} />
        )}
      </AnimatePresence>
    </Layout>
  );
}
