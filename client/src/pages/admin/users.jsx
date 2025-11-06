import React, { useState, useEffect, useCallback } from "react";
import Layout from "../../components/Layout/Layout";
// Nota: Se asume que estos archivos son externos y accesibles
import { UserService, AuthService } from "../../API/auth.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import InputWithIcon from "../../components/InputWithIcon.jsx";
import {
  FiUser,
  FiEdit,
  FiTrash,
  FiX,
  FiCheckCircle,
  FiAlertTriangle,
  FiLoader,
} from "react-icons/fi";
import { User, CreditCard, Mail, Lock, Settings } from "react-feather";
import { motion, AnimatePresence } from "framer-motion";

// =======================================================
// CONFIGURACIÓN Y HOOK DE GESTIÓN DE ESTADO (CUSTOM HOOK)
// =======================================================

const initialFormData = {
  nombre_completo: "",
  identificacion_fiscal: "",
  email: "",
  password: "",
  rol_id: 1,
};

const roleOptions = [
  { value: 1, label: "Administrador" },
  { value: 2, label: "Ventas" },
];

function useUserManagement() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const loadUsers = useCallback(async (query = "") => {
    try {
      const res = query
        ? await UserService.searchUsers(query)
        : await UserService.getAllUsers();
      setUsers(res);
    } catch (err) {
      console.error("Error al obtener o buscar usuarios:", err);
      setStatusMessage({
        type: "error",
        text: "Error de conexión al cargar los usuarios.",
      });
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSearch = (text) => {
    loadUsers(text.trim());
  };

  const handleRowDoubleClick = (user) => {
    setSelectedUser(user);
    setShowMenu(true);
  };

  const handleCloseMenu = () => {
    setShowMenu(false);
    setSelectedUser(null);
  };

  const handleOpenCreateModal = () => {
    setFormData(initialFormData);
    setSelectedUser(null);
    setShowModal(true);
  };

  const handleEdit = (user) => {
    setFormData({
      nombre_completo: user.nombre_completo,
      identificacion_fiscal: user.identificacion_fiscal,
      email: user.email,
      password: "",
      rol_id: user.rol_id,
    });
    setSelectedUser(user);
    setShowModal(true);
    handleCloseMenu();
  };

  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
    handleCloseMenu();
  };

  const handleConfirmDelete = async () => {
    if (!selectedUser) return;
    try {
      await UserService.deleteUser(selectedUser.id);
      await loadUsers();
      setShowDeleteModal(false);
      setStatusMessage({
        type: "success",
        text: `Usuario ${selectedUser.nombre_completo} eliminado con éxito.`,
      });
    } catch (err) {
      console.error("Error al eliminar usuario:", err);
      setStatusMessage({
        type: "error",
        text: "Error al intentar eliminar usuario.",
      });
    }
    setSelectedUser(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rol_id" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Nota: Mantener el mensaje de status en el modal mientras se envía, no limpiarlo aquí.
    const isEditing = !!selectedUser?.id;

    try {
      if (isEditing) {
        await UserService.updateUser(selectedUser.id, formData);
        setStatusMessage({
          type: "success",
          text: "Usuario actualizado con éxito 🎉",
        });
      } else {
        await AuthService.register({
          name: formData.nombre_completo,
          email: formData.email,
          password: formData.password,
          identification: formData.identificacion_fiscal,
          rol_id: formData.rol_id,
        });
        setStatusMessage({
          type: "success",
          text: "Usuario registrado con éxito 🎉",
        });
      }

      setShowModal(false);
      setFormData(initialFormData);
      setSelectedUser(null);
      await loadUsers();
    } catch (err) {
      const errorText =
        err.response?.data?.message ||
        `Error al ${isEditing ? "actualizar" : "registrar"} usuario`;
      // Solo mostrar el mensaje de error en el modal (no global) si falla.
      setStatusMessage({ type: "error", text: errorText });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    users,
    selectedUser,
    showModal,
    setShowModal,
    showDeleteModal,
    setShowDeleteModal,
    statusMessage,
    setStatusMessage,
    isSubmitting,
    showMenu,
    setShowMenu,
    formData,
    handleSearch,
    handleRowDoubleClick,
    handleCloseMenu,
    handleOpenCreateModal,
    handleEdit,
    handleDeleteClick,
    handleConfirmDelete,
    handleChange,
    handleSubmit,
  };
}

// ===================================
// COMPONENTES REUTILIZABLES AUXILIARES
// ===================================

function RoleBadge({ roleId }) {
  const role =
    roleOptions.find((r) => r.value === roleId)?.label || "Desconocido";
  const baseClasses = "text-xs font-semibold px-2.5 py-0.5 rounded-full";
  let colorClass = "bg-gray-700 text-gray-300";

  switch (roleId) {
    case 1:
      colorClass =
        "bg-indigo-600/20 text-indigo-300 border border-indigo-500/50";
      break;
    case 2:
      colorClass = "bg-green-600/20 text-green-300 border border-green-500/50";
      break;
    default:
      break;
  }

  return <span className={`${baseClasses} ${colorClass}`}>{role}</span>;
}

function DetailItem({ label, value }) {
  return (
    <p className="flex gap-2">
      <span className="font-semibold text-indigo-300 w-28 flex-shrink-0 text-right">
        {label}:
      </span>
      <span className="font-light">{value}</span>
    </p>
  );
}

function StatusAlert({ message, onDismiss }) {
  const isSuccess = message.type === "success";
  const bgClass = isSuccess
    ? "bg-green-50 text-green-700 border-green-200"
    : "bg-red-50 text-red-700 border-red-200";
  const Icon = isSuccess ? FiCheckCircle : FiAlertTriangle;

  // Use useEffect para ocultar automáticamente mensajes de éxito después de un tiempo
  useEffect(() => {
    if (isSuccess && onDismiss) {
      const timer = setTimeout(() => {
        onDismiss();
      }, 4000);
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
      {/* Solo muestra el botón de cerrar si no es éxito o si la función onDismiss está presente */}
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
// MODALES (REDIMENSIONADOS Y MEJORADOS)
// =======================================

function DeleteModal({ onCancel, onConfirm, userName }) {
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
          Estás por eliminar al usuario <strong>{userName}</strong>. Esta acción
          es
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

function UserFormModal({
  formData,
  onClose,
  onSubmit,
  isSubmitting,
  statusMessage,
  handleChange,
  isEditing,
}) {
  const title = isEditing ? "Editar Usuario" : "Registro de Usuario";
  const submitText = isEditing ? "Actualizar Perfil" : "Registrar Usuario";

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
        // MAX-W-XL y GRIDS para hacerlo más ancho que largo
        className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 w-full max-w-xl lg:max-w-2xl shadow-2xl relative text-gray-800 border border-white/50 max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-100 focus:outline-none"
        >
          <FiX className="w-6 h-6" />
        </button>

        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-100 p-3 rounded-full mb-4">
            <User className="w-8 h-8 text-indigo-600" strokeWidth={2} />
          </div>
          <h2 className="text-4xl font-extrabold text-center text-gray-900 tracking-tight">
            {title} 🚀
          </h2>
          <p className="text-md text-gray-500 mt-2 font-light">
            Completa los datos para{" "}
            {isEditing ? "actualizar el perfil" : "crear un nuevo perfil"}.
          </p>
        </div>

        {/* Status Alert dentro del modal */}
        {statusMessage && (
          <StatusAlert message={statusMessage} onDismiss={() => {}} />
        )}

        <form
          onSubmit={onSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6"
        >
          <InputWithIcon
            id="nombre_completo"
            label="Nombre Completo"
            name="nombre_completo"
            value={formData.nombre_completo}
            onChange={handleChange}
            icon={User}
            required
          />
          <InputWithIcon
            id="identificacion_fiscal"
            label="Identificación Fiscal"
            name="identificacion_fiscal"
            value={formData.identificacion_fiscal}
            onChange={handleChange}
            icon={CreditCard}
            required
          />
          <InputWithIcon
            id="email"
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            icon={Mail}
            required
          />
          <InputWithIcon
            id="password"
            label={isEditing ? "Nueva Contraseña (Opcional)" : "Contraseña"}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            icon={Lock}
            required={!isEditing}
          />
          {/* El campo de rol ocupa el ancho completo para centrarlo si es necesario */}
          <div className="sm:col-span-2">
            <InputWithIcon
              id="rol_id"
              label="Rol de Usuario"
              name="rol_id"
              value={formData.rol_id}
              onChange={handleChange}
              icon={Settings}
              isSelect
              options={roleOptions}
              required
            />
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
                  : "Crear Nuevo Usuario"}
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

export default function AdminUsersPage() {
  const {
    users,
    selectedUser,
    showModal,
    setShowModal,
    showDeleteModal,
    setShowDeleteModal,
    statusMessage,
    isSubmitting,
    showMenu,
    handleSearch,
    handleRowDoubleClick,
    handleCloseMenu,
    handleOpenCreateModal,
    handleEdit,
    handleDeleteClick,
    handleConfirmDelete,
    handleChange,
    handleSubmit,
    formData,
  } = useUserManagement();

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
                Administración de Usuarios
              </h1>
              {/* Contenedor estable para Búsqueda y Botón */}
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
                  <FiUser /> Crear Usuario
                </motion.button>
              </div>
            </header>

            {/* Mensaje de estado global (Centrado) */}
            <AnimatePresence>
              {statusMessage &&
                statusMessage.type === "success" && ( // Solo mostrar el éxito globalmente
                  <StatusAlert
                    message={statusMessage}
                    onDismiss={() => setShowModal(false)}
                  />
                )}
            </AnimatePresence>

            {/* Tabla de Usuarios */}
            <section className="bg-white/10 backdrop-blur-lg p-5 rounded-xl shadow-2xl overflow-hidden mt-6 min-h-[600px]">
              <div className="max-h-[100vh] overflow-y-auto scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-transparent">
                <table className="w-full text-left text-white border-separate border-spacing-y-2">
                  <thead className="sticky top-0 bg-black/40 text-sm uppercase tracking-wider text-gray-300 shadow-md">
                    <tr>
                      <th className="p-3 rounded-l-lg">Nombre</th>
                      <th className="p-3">Identificación</th>
                      <th className="p-3">Email</th>
                      <th className="p-3 rounded-r-lg">Rol</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length > 0 ? (
                      users.map((u) => (
                        <motion.tr
                          key={u.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="bg-white/5 border-b border-white/10 hover:bg-white/15 cursor-pointer transition-all duration-150 rounded-lg shadow-sm"
                          onDoubleClick={() => handleRowDoubleClick(u)}
                        >
                          <td className="p-3 rounded-l-lg font-medium">
                            {u.nombre_completo}
                          </td>
                          <td className="p-3 text-gray-300">
                            {u.identificacion_fiscal}
                          </td>
                          <td className="p-3 text-gray-300">{u.email}</td>
                          <td className="p-3 rounded-r-lg">
                            <RoleBadge roleId={u.rol_id} />
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          className="text-center p-8 text-gray-400"
                          colSpan="4"
                        >
                          <FiAlertTriangle className="w-6 h-6 inline-block mr-2" />{" "}
                          No se encontraron usuarios.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Panel usuario seleccionado (Flotante) */}
            <AnimatePresence>
              {showMenu && selectedUser && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="fixed bottom-6 left-1/2 -translate-x-1/2 w-11/12 max-w-4xl bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/10 z-30"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-white font-extrabold text-2xl mb-4 flex items-center gap-2 tracking-wide">
                      <FiUser className="text-indigo-400 w-6 h-6" /> Detalles de{" "}
                      {selectedUser.nombre_completo.split(" ")[0]}
                    </h3>
                    <motion.button
                      whileHover={{ rotate: 0 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCloseMenu}
                      className="text-white/70 rounded-full hover:text-red-400  p-1"
                    >
                      <FiX className="w-6 h-6" />
                    </motion.button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-6 mt-4">
                    <div className="text-sm text-white space-y-2">
                      <DetailItem
                        label="Nombre"
                        value={selectedUser.nombre_completo}
                      />
                      <DetailItem
                        label="Identificación"
                        value={selectedUser.identificacion_fiscal}
                      />
                      <DetailItem label="Email" value={selectedUser.email} />
                      <DetailItem
                        label="Rol"
                        value={
                          roleOptions.find(
                            (r) => r.value === selectedUser.rol_id
                          )?.label
                        }
                      />
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <ButtonAction
                        onClick={() => handleEdit(selectedUser)}
                        color="blue"
                        icon={<FiEdit />}
                        text="Editar"
                      />
                      <ButtonAction
                        onClick={() => handleDeleteClick(selectedUser)}
                        color="red"
                        icon={<FiTrash />}
                        text="Eliminar"
                      />
                    </div>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modales fuera del contenedor central para asegurar la posición fija */}
      <AnimatePresence>
        {showModal && (
          <UserFormModal
            formData={formData}
            onClose={() => setShowModal(false)}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            statusMessage={statusMessage}
            handleChange={handleChange}
            isEditing={!!selectedUser?.id}
          />
        )}
        {showDeleteModal && (
          <DeleteModal
            onCancel={() => setShowDeleteModal(false)}
            onConfirm={handleConfirmDelete}
            userName={selectedUser?.nombre_completo}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}
