// ProductsAdmin.jsx
import React, { useState, useEffect, useCallback } from "react";
import Layout from "../../components/Layout/Layout";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import InputWithIcon from "../../components/InputWithIcon.jsx";
import {
  FiPackage,
  FiEdit,
  FiTrash,
  FiX,
  FiPlus,
  FiAlertTriangle,
  FiCheckCircle,
  FiLoader,
  FiDollarSign,
  FiHash,
  FiZap,
} from "react-icons/fi";
import { CiBarcode } from "react-icons/ci";
import { motion, AnimatePresence } from "framer-motion";

import ProductService from "../../API/productos.API.js";

// =======================================================
// CONFIGURACIÓN Y HOOK DE GESTIÓN DE ESTADO (CUSTOM HOOK)
// =======================================================

const initialFormData = {
  nombre: "",
  sku: "",
  codigo_barras: "",
  precio_venta: "",
  costo: "",
  stock_minimo: 0,
  descripcion: "",
  habilitado: true,
};

function useProductManagement() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const loadProducts = useCallback(async (query = "") => {
    try {
      const res = await ProductService.getAll(query ? { search: query } : {});
      setProducts(res);
    } catch (err) {
      console.error("Error al obtener o buscar productos:", err);
      setStatusMessage({
        type: "error",
        text: "Error de conexión al cargar los productos.",
      });
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleSearch = (text) => {
    loadProducts(text.trim());
  };

  const handleRowDoubleClick = (product) => {
    setSelectedProduct(product);
    setShowMenu(true);
  };

  const handleCloseMenu = () => {
    setShowMenu(false);
    setSelectedProduct(null);
  };

  const handleOpenCreateModal = () => {
    setFormData(initialFormData);
    setSelectedProduct(null);
    setShowModal(true);
  };

  const handleEditClick = (product) => {
    setFormData({
      nombre: product.nombre || "",
      sku: product.sku || "",
      codigo_barras: product.codigo_barras || "",
      // Importante: Al editar, aseguramos que el valor sea string para el campo <input type="number">
      precio_venta: String(product.precio_venta || ""),
      costo: String(product.costo || ""),
      stock_minimo: product.stock_minimo || 0,
      descripcion: product.descripcion || "",
      habilitado: product.habilitado ?? true,
    });
    setSelectedProduct(product);
    setShowModal(true);
    handleCloseMenu();
  };

  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
    handleCloseMenu();
  };

  const handleConfirmDelete = async () => {
    if (!selectedProduct) return;
    try {
      await ProductService.delete(selectedProduct.id);
      await loadProducts();
      setShowDeleteModal(false);
      setStatusMessage({
        type: "success",
        text: `Producto ${selectedProduct.nombre} eliminado con éxito.`,
      });
    } catch (err) {
      console.error("Error al eliminar producto:", err);
      setStatusMessage({
        type: "error",
        text: "Error al intentar eliminar el producto.",
      });
    }
    setSelectedProduct(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "stock_minimo"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);
    const isEditing = !!selectedProduct?.id;

    // VALIDACIÓN DE NÚMEROS POSITIVOS
    const precioVenta = Number(formData.precio_venta);
    const costo = Number(formData.costo);

    if (isNaN(precioVenta) || precioVenta <= 0 || isNaN(costo) || costo <= 0) {
      setStatusMessage({
        type: "error",
        text: "El Precio de Venta y el Costo deben ser números válidos y mayores que cero.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        // Convertimos a Number aquí para enviar a la API
        precio_venta: precioVenta,
        costo: costo,
        stock_minimo: Number(formData.stock_minimo),
      };

      if (isEditing) {
        // === ACTUALIZAR ===
        await ProductService.update(selectedProduct.id, payload);
        setStatusMessage({
          type: "success",
          text: "Producto actualizado con éxito 🎉",
        });
      } else {
        // === CREAR ===
        await ProductService.create(payload);
        setStatusMessage({
          type: "success",
          text: "Producto registrado con éxito 🎉",
        });
      }

      setShowModal(false);
      setFormData(initialFormData);
      setSelectedProduct(null);
      await loadProducts();
    } catch (err) {
      const errorText =
        err.response?.data?.message ||
        `Error al ${isEditing ? "actualizar" : "registrar"} producto`;
      setStatusMessage({ type: "error", text: errorText });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    products,
    selectedProduct,
    showModal,
    setShowModal,
    showDeleteModal,
    setShowDeleteModal,
    statusMessage,
    setStatusMessage,
    isSubmitting,
    showMenu,
    handleSearch,
    handleRowDoubleClick,
    handleCloseMenu,
    handleOpenCreateModal,
    handleEditClick,
    handleDeleteClick,
    handleConfirmDelete,
    handleChange,
    handleSubmit,
    formData,
  };
}

// ===================================
// COMPONENTES REUTILIZABLES AUXILIARES
// ===================================

function DetailItem({ label, value }) {
  return (
    <p className="flex justify-between gap-2 border-b border-white/20 pb-1 mb-1">
      <span className="font-semibold text-indigo-300 flex-shrink-0">
        {label}:
      </span>
      <span className="font-light text-right">{value}</span>
    </p>
  );
}

function StatusAlert({ message, onDismiss }) {
  const isSuccess = message.type === "success";
  const bgClass = isSuccess
    ? "bg-green-50 text-green-700 border-green-200"
    : "bg-red-50 text-red-700 border-red-200";
  const Icon = isSuccess ? FiCheckCircle : FiAlertTriangle;

  useEffect(() => {
    if (isSuccess && onDismiss) {
      const timer = setTimeout(() => onDismiss(), 4000);
      return () => clearTimeout(timer);
    }
  }, [message, isSuccess, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`p-4 rounded-xl flex items-start justify-between gap-4 transition-all duration-300 shadow-xl border ${bgClass} w-full max-w-xl mx-auto z-40`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <Icon
          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
            isSuccess ? "text-green-500" : "text-red-500"
          }`}
        />
        <p className="font-medium text-sm">{message.text}</p>
      </div>
      {!isSuccess && onDismiss && (
        <button
          onClick={onDismiss}
          className={`text-opacity-70 hover:text-opacity-100 transition-opacity p-1 rounded-full ${
            isSuccess ? "text-green-900" : "text-red-900"
          }`}
        >
          <FiX className="w-5 h-5" />
        </button>
      )}
    </motion.div>
  );
}

function ButtonAction({ onClick, color, icon, text }) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600 shadow-[0px_4px_32px_0_rgba(59,130,246,.40)] hover:from-blue-600 hover:to-blue-700",
    red: "from-red-500 to-red-600 shadow-[0px_4px_32px_0_rgba(239,68,68,.40)] hover:from-red-600 hover:to-red-700",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`cursor-pointer bg-gradient-to-b ${colorClasses[color]} px-6 py-3 rounded-xl text-white font-medium relative transition-all duration-200 overflow-hidden group flex-shrink-0`}
    >
      <div className="relative overflow-hidden">
        <p className="flex items-center gap-1 transition-transform duration-500 ease-in-out group-hover:-translate-y-7">
          {icon} {text}
        </p>
        <p className="absolute top-7 left-0 flex items-center gap-1 transition-transform duration-500 ease-in-out group-hover:top-0">
          {icon} {text}
        </p>
      </div>
    </motion.button>
  );
}

// =======================================
// MODALES
// =======================================

function DeleteModal({ onCancel, onConfirm, productName }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-gray-900/70 backdrop-blur-sm flex justify-center items-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl text-gray-800 border border-gray-100/50"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FiAlertTriangle className="w-6 h-6 text-red-500" /> Confirmar
          Eliminación
        </h2>
        <p className="text-gray-600 mb-6">
          Estás por eliminar el producto <strong>{productName}</strong>. Esta
          acción es
          <span className="font-semibold text-red-600"> irreversible</span>.
          ¿Continuar?
        </p>
        <div className="flex justify-end gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onCancel}
            className="px-5 py-2 rounded-xl font-medium bg-gray-200 hover:bg-gray-300 transition-all"
          >
            Cancelar
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onConfirm}
            className="px-5 py-2 rounded-xl font-medium bg-red-600 hover:bg-red-700 text-white transition-all shadow-md"
          >
            Sí, Eliminar
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProductFormModal({
  formData,
  onClose,
  onSubmit,
  isSubmitting,
  statusMessage,
  handleChange,
  isEditing,
  onClearStatus, // <-- función para limpiar status desde el modal
}) {
  const title = isEditing ? "Editar Producto" : "Registro de Producto";
  const submitText = isEditing ? "Actualizar Producto" : "Registrar Producto";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-gray-900/70 backdrop-blur-sm flex justify-center items-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        // Más ancho que largo con max-w-2xl
        className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 w-full max-w-xl lg:max-w-2xl shadow-2xl relative text-gray-800 border border-white/50 max-h-[90vh] overflow-y-auto"
      >
        <motion.button
          whileHover={{ rotate: 90, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-red-500 transition-colors p-3 rounded-full hover:bg-gray-100 focus:outline-none"
          title="Cerrar"
        >
          <FiX className="w-6 h-6" />
        </motion.button>

        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-100 p-3 rounded-full mb-4">
            <FiPackage className="w-8 h-8 text-indigo-600" strokeWidth={2} />
          </div>
          <h2 className="text-4xl font-extrabold text-center text-gray-900 tracking-tight">
            {title} 📦
          </h2>
        </div>

        {/* Muestra el error de validación o el estado de la API */}
        <AnimatePresence>
          {statusMessage && (
            <StatusAlert
              message={statusMessage}
              onDismiss={() => {
                if (onClearStatus) onClearStatus();
              }}
            />
          )}
        </AnimatePresence>

        <form
          onSubmit={onSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6"
        >
          <InputWithIcon
            id="nombre"
            label="Nombre del Producto"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            icon={FiPackage}
            required
          />
          <InputWithIcon
            id="sku"
            label="SKU"
            name="sku"
            value={formData.sku}
            onChange={handleChange}
            icon={FiHash}
            required
          />
          <InputWithIcon
            id="codigo_barras"
            label="Código de Barras"
            name="codigo_barras"
            value={formData.codigo_barras}
            onChange={handleChange}
            icon={CiBarcode}
          />
          <InputWithIcon
            id="precio_venta"
            label="Precio de Venta"
            type="number"
            name="precio_venta"
            value={formData.precio_venta}
            onChange={handleChange}
            icon={FiDollarSign}
            min="0.01"
            step="0.01"
            required
          />
          <InputWithIcon
            id="costo"
            label="Costo/Precio Lista"
            type="number"
            name="costo"
            value={formData.costo}
            onChange={handleChange}
            icon={FiDollarSign}
            min="0.01"
            step="0.01"
            required
          />
          <InputWithIcon
            id="stock_minimo"
            label="Stock Mínimo"
            type="number"
            name="stock_minimo"
            value={formData.stock_minimo}
            onChange={handleChange}
            icon={FiZap}
            min="0"
            required
          />

          {/* Descripción (ancho completo) */}
          <div className="sm:col-span-2">
            <InputWithIcon
              id="descripcion"
              label="Descripción"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              isTextArea
              rows="3"
            />
          </div>

          {/* Checkbox (ancho completo) */}
          <div className="sm:col-span-2 flex items-center pt-2">
            <label className="flex items-center cursor-pointer text-gray-700">
              <input
                id="habilitado"
                name="habilitado"
                type="checkbox"
                checked={formData.habilitado}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-indigo-600 transition duration-150 ease-in-out border-gray-300 rounded-md shadow-sm focus:ring-indigo-500"
              />
              <span className="ml-3 text-lg font-medium">
                Producto Habilitado para Venta
              </span>
            </label>
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileTap={{ scale: 0.98 }}
            className="sm:col-span-2 group relative bg-indigo-600 text-white font-bold text-lg py-3 rounded-xl transition duration-300 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 shadow-lg hover:shadow-xl mt-4 overflow-hidden disabled:bg-indigo-400 disabled:cursor-not-allowed"
          >
            <div className="relative overflow-hidden">
              <span className="opacity-100 transition-transform duration-300 ease-out group-hover:-translate-y-full flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <FiLoader className="animate-spin w-5 h-5" /> Procesando...
                  </>
                ) : (
                  submitText
                )}
              </span>
              <span className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
                {isSubmitting
                  ? "Espera un momento"
                  : isEditing
                  ? "Guardar Cambios"
                  : "Crear Nuevo Producto"}
              </span>
            </div>
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}

// ===============================
// COMPONENTE PRINCIPAL DE PÁGINA
// ===============================

export default function ProductsAdmin() {
  const {
    products,
    selectedProduct,
    showModal,
    setShowModal,
    showDeleteModal,
    setShowDeleteModal,
    statusMessage,
    setStatusMessage,
    isSubmitting,
    showMenu,
    handleSearch,
    handleRowDoubleClick,
    handleCloseMenu,
    handleOpenCreateModal,
    handleEditClick,
    handleDeleteClick,
    handleConfirmDelete,
    handleChange,
    handleSubmit,
    formData,
  } = useProductManagement();

  return (
    <Layout>
      <div className="relative min-h-screen max-h-screen flex flex-col w-full">
        {/* Fondo y Oscurecimiento */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/fondo-login4.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        <div className="relative z-10 p-6 flex flex-col gap-6 overflow-y-auto w-full">
          {/* Contenedor centralizado y estable */}
          <div className="w-full max-w-7xl mx-auto text-white">
            {/* Header */}
            <header className="flex flex-wrap justify-between items-center mt-4 gap-4">
              <h1 className="text-4xl font-extrabold tracking-tight drop-shadow-lg flex-shrink-0">
                Gestión de Productos
              </h1>
              <div className="flex gap-4 items-center flex-wrap flex-shrink-0">
                <div className="w-72">
                  <CosmicSearch onSearch={handleSearch} />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpenCreateModal}
                  className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-6 py-2 rounded-xl font-semibold shadow-xl transition-all duration-200 flex items-center gap-2 flex-shrink-0"
                >
                  <FiPlus /> Crear Producto
                </motion.button>
              </div>
            </header>

            {/* Mensaje de estado global (Centrado) */}
            <div className="pt-4">
              <AnimatePresence>
                {/* Solo mostramos mensajes de éxito globalmente para no duplicar si el error está en el modal */}
                {statusMessage && statusMessage.type === "success" && (
                  <StatusAlert
                    message={statusMessage}
                    onDismiss={() => setStatusMessage(null)}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Tabla de Productos */}
            <section className="bg-white/10 backdrop-blur-lg p-5 rounded-xl shadow-2xl overflow-hidden mt-6 min-h-[300px]">
              <div className="max-h-[50vh] overflow-y-auto scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-transparent">
                <table className="w-full text-left text-white border-separate border-spacing-y-2">
                  <thead className="sticky top-0 bg-black/40 text-sm uppercase tracking-wider text-gray-300 shadow-md">
                    <tr>
                      <th className="p-3 rounded-l-lg">ID</th>
                      <th className="p-3">Nombre</th>
                      <th className="p-3">SKU</th>
                      <th className="p-3">Código barras</th>
                      <th className="p-3 rounded-r-lg">Precio venta</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length > 0 ? (
                      products.map((p) => (
                        <motion.tr
                          key={p.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="bg-white/5 border-b border-white/10 hover:bg-white/15 cursor-pointer transition-all duration-150 rounded-lg shadow-sm"
                          onDoubleClick={() => handleRowDoubleClick(p)}
                        >
                          <td className="p-3 rounded-l-lg font-medium">
                            {p.id}
                          </td>
                          <td className="p-3">{p.nombre}</td>
                          <td className="p-3 text-gray-300">{p.sku}</td>
                          <td className="p-3 text-gray-300">
                            {p.codigo_barras}
                          </td>
                          <td className="p-3 rounded-r-lg font-semibold text-green-300">
                            {/* CORRECCIÓN: Aseguramos que sea número antes de toFixed() */}
                            ${Number(p.precio_venta)?.toFixed(2) || "0.00"}
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          className="text-center p-8 text-gray-400"
                          colSpan="5"
                        >
                          <FiAlertTriangle className="w-6 h-6 inline-block mr-2" />{" "}
                          No se encontraron productos.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Panel producto seleccionado (Flotante) */}
            <AnimatePresence>
              {showMenu && selectedProduct && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="fixed bottom-6 left-1/2 -translate-x-1/2 w-11/12 max-w-4xl bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/10 z-30"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-white font-extrabold text-2xl mb-4 flex items-center gap-2 tracking-wide">
                      <FiPackage className="text-indigo-400 w-6 h-6" />{" "}
                      {selectedProduct.nombre}
                    </h3>
                    {/* El botón de cerrar con animación de rotación */}
                    <motion.button
                      whileHover={{ rotate: 90, scale: 1.05 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCloseMenu}
                      className="text-white/70 hover:text-red-400 transition-all p-2 rounded-full"
                      title="Cerrar"
                    >
                      <FiX className="w-6 h-6" />
                    </motion.button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-sm text-white mb-6">
                    <div className="space-y-1">
                      <DetailItem label="SKU" value={selectedProduct.sku} />
                      <DetailItem
                        label="Cód. Barras"
                        value={selectedProduct.codigo_barras}
                      />
                      <DetailItem
                        label="Precio Venta"
                        // CORRECCIÓN: Aseguramos que sea número antes de toFixed()
                        value={`$${
                          Number(selectedProduct.precio_venta)?.toFixed(2) ||
                          "0.00"
                        }`}
                      />
                      <DetailItem
                        label="Costo/Lista"
                        // CORRECCIÓN: Aseguramos que sea número antes de toFixed()
                        value={`$${
                          Number(selectedProduct.costo)?.toFixed(2) || "0.00"
                        }`}
                      />
                    </div>
                    <div className="space-y-1">
                      <DetailItem
                        label="Stock Mínimo"
                        value={selectedProduct.stock_minimo}
                      />
                      <DetailItem
                        label="Habilitado"
                        value={selectedProduct.habilitado ? "Sí" : "No"}
                      />
                      <p className="font-semibold text-indigo-300 pt-2">
                        Descripción:
                      </p>
                      <p className="font-light text-gray-200 italic break-words line-clamp-2">
                        {selectedProduct.descripcion || "Sin descripción."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center">
                    <ButtonAction
                      onClick={() => handleEditClick(selectedProduct)}
                      color="blue"
                      icon={<FiEdit />}
                      text="Editar Producto"
                    />
                    <ButtonAction
                      onClick={() => handleDeleteClick(selectedProduct)}
                      color="red"
                      icon={<FiTrash />}
                      text="Eliminar Producto"
                    />
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modales */}
      <AnimatePresence>
        {showModal && (
          <ProductFormModal
            formData={formData}
            onClose={() => setShowModal(false)}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            statusMessage={statusMessage}
            handleChange={handleChange}
            isEditing={!!selectedProduct?.id}
            onClearStatus={() => setStatusMessage(null)}
          />
        )}
        {showDeleteModal && (
          <DeleteModal
            onCancel={() => setShowDeleteModal(false)}
            onConfirm={handleConfirmDelete}
            productName={selectedProduct?.nombre}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}
