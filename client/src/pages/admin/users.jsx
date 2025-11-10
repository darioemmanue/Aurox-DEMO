// ========================================================
// 📁 FILE: src/pages/AdminUsersPage.jsx
// 🔧 Descripción: Panel de administración de usuarios con
//                 edición inline y panel de vidrio animado.
// ========================================================

import React, { useState, useEffect, useCallback } from "react";
import Layout from "../../components/Layout/Layout";
import { UserService, AuthService } from "../../API/auth.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import {
  FiUser,
  FiEdit,
  FiTrash,
  FiX,
  FiPlus,
  FiMail,
  FiLock,
  FiHash,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

// ========================================================
// ⚙️ CONFIGURACIONES Y CONSTANTES
// ========================================================

const roleOptions = [
  { value: 1, label: "Administrador" },
  { value: 2, label: "Ventas" },
];

const initialFormData = {
  nombre_completo: "",
  identificacion_fiscal: "",
  email: "",
  password: "",
  rol_id: 1,
};

// ========================================================
// 🧠 HOOK: Gestión completa de usuarios
// ========================================================

function useUserManagement() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const loadUsers = useCallback(async (query = "") => {
    try {
      const res = query
        ? await UserService.searchUsers(query)
        : await UserService.getAllUsers();
      setUsers(res);
    } catch (err) {
      console.error("Error al obtener usuarios:", err);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSearch = (text) => loadUsers(text.trim());

  const handleRowDoubleClick = (u) => {
    setSelectedUser(u);
    setFormData({
      nombre_completo: u.nombre_completo,
      identificacion_fiscal: u.identificacion_fiscal,
      email: u.email,
      password: "",
      rol_id: u.rol_id,
    });
    setIsEditing(true);
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    setFormData(initialFormData);
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rol_id" ? Number(value) : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      if (selectedUser) {
        await UserService.updateUser(selectedUser.id, formData);
        setStatusMessage({ type: "success", text: "Usuario actualizado ✅" });
      } else {
        await AuthService.register({
          name: formData.nombre_completo,
          email: formData.email,
          password: formData.password,
          identification: formData.identificacion_fiscal,
          rol_id: formData.rol_id,
        });
        setStatusMessage({ type: "success", text: "Usuario creado 🎉" });
      }
      await loadUsers();
      setIsEditing(false);
      setSelectedUser(null);
    } catch (err) {
      console.error(err);
      setStatusMessage({ type: "error", text: "Error al guardar cambios ❌" });
    }
  };

  const handleDelete = async (u) => {
    try {
      await UserService.deleteUser(u.id);
      setStatusMessage({ type: "success", text: "Usuario eliminado 🗑️" });
      await loadUsers();
    } catch {
      setStatusMessage({ type: "error", text: "Error al eliminar usuario" });
    }
  };

  return {
    users,
    selectedUser,
    formData,
    handleChange,
    handleSubmit,
    handleRowDoubleClick,
    handleAddUser,
    handleDelete,
    handleSearch,
    isEditing,
    setIsEditing,
    statusMessage,
    setStatusMessage,
  };
}

// ========================================================
// 🎨 COMPONENTE: Etiqueta de Rol
// ========================================================

function RoleBadge({ roleId }) {
  const role =
    roleOptions.find((r) => r.value === roleId)?.label || "Desconocido";
  const color =
    roleId === 1
      ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/50"
      : "bg-green-600/20 text-green-300 border border-green-500/50";
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${color}`}
    >
      {role}
    </span>
  );
}

// ========================================================
// 💬 COMPONENTE: Mensaje flotante de estado
// ========================================================

function StatusMessage({ message, onClose }) {
  if (!message) return null;
  const isSuccess = message.type === "success";
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl shadow-lg z-50 text-sm ${
        isSuccess ? "bg-green-600/90 text-white" : "bg-red-600/90 text-white"
      }`}
    >
      {message.text}
      <button className="ml-3 text-white/70 hover:text-white" onClick={onClose}>
        <FiX />
      </button>
    </motion.div>
  );
}

// ========================================================
// 🧊 PANEL VIDRIO: Detalle y edición inline
// ========================================================

function EditGlassPanel({
  formData,
  handleChange,
  handleSubmit,
  setIsEditing,
  selectedUser,
  handleDelete,
}) {
  const [editingField, setEditingField] = useState(null);

  const toggleEdit = (field) => {
    setEditingField((prev) => (prev === field ? null : field));
  };

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 180 }}
      className="fixed bottom-0 left-0 w-full sm:w-[600px] sm:left-1/2 sm:-translate-x-1/2 
                 bg-white/10 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/20 
                 p-6 z-50 text-white flex flex-col items-start"
    >
      {/* Header */}
      <div className="flex justify-between items-center w-full mb-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FiUser className="text-indigo-400" />
          {formData.nombre_completo || "Nuevo Usuario"}
        </h2>
        <button
          onClick={() => setIsEditing(false)}
          className="bg-white/10 hover:bg-white/20 p-2 rounded-full"
        >
          <FiX size={18} />
        </button>
      </div>

      {/* Campos editables */}
      <div className="grid grid-cols-2 gap-4 w-full mb-6">
        {[
          { label: "Nombre", name: "nombre_completo", icon: <FiUser /> },
          {
            label: "Identificación",
            name: "identificacion_fiscal",
            icon: <FiHash />,
          },
          { label: "Email", name: "email", icon: <FiMail /> },
          { label: "Contraseña", name: "password", icon: <FiLock /> },
        ].map((field) => (
          <div key={field.name}>
            <label className="text-sm text-indigo-300 flex items-center gap-2 mb-1">
              {field.icon} {field.label}
            </label>
            {editingField === field.name ? (
              <input
                name={field.name}
                type={field.name === "password" ? "password" : "text"}
                value={formData[field.name]}
                onChange={handleChange}
                onBlur={() => toggleEdit(null)}
                autoFocus
                className="w-full bg-white/20 rounded-lg px-3 py-2 outline-none 
                           focus:ring-2 focus:ring-indigo-400 text-white"
              />
            ) : (
              <p
                onClick={() => toggleEdit(field.name)}
                className="w-full bg-white/10 rounded-lg px-3 py-2 cursor-pointer hover:bg-white/20 transition"
              >
                {formData[field.name] || (
                  <span className="text-white/50">Click para editar...</span>
                )}
              </p>
            )}
          </div>
        ))}

        {/* Rol */}
        <div className="col-span-2">
          <label className="text-sm text-indigo-300 mb-1 block">Rol</label>
          <select
            name="rol_id"
            value={formData.rol_id}
            onChange={handleChange}
            className="w-full bg-white/20 rounded-lg px-3 py-2 text-white outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {roleOptions.map((r) => (
              <option key={r.value} value={r.value} className="bg-gray-800">
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Botones */}
      <div className="flex justify-end gap-4 w-full">
        {selectedUser && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleDelete(selectedUser)}
            className="bg-red-600/70 hover:bg-red-600 px-4 py-2 rounded-xl font-semibold"
          >
            <FiTrash className="inline mr-2" />
            Eliminar
          </motion.button>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-xl font-semibold"
        >
          <FiEdit className="inline mr-2" />
          {selectedUser ? "Guardar Cambios" : "Crear Usuario"}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ========================================================
// 🧭 COMPONENTE PRINCIPAL: AdminUsersPage
// ========================================================

export default function AdminUsersPage() {
  const {
    users,
    selectedUser,
    formData,
    handleChange,
    handleSubmit,
    handleRowDoubleClick,
    handleAddUser,
    handleDelete,
    handleSearch,
    isEditing,
    setIsEditing,
    statusMessage,
    setStatusMessage,
  } = useUserManagement();

  return (
    <Layout>
      <div className="relative min-h-screen text-white overflow-hidden rounded-2xl shadow-xl">
        {/* Fondo borroso */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/fondo-login4.jpg)" }}
        />
        <div className="absolute inset-0 backdrop-blur-sm backdrop-brightness-120"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Contenido principal */}
        <div className="relative z-10 p-6 max-w-6xl mx-auto">
          <header className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <h1 className="text-3xl font-extrabold tracking-tight">
              Administración de Usuarios
            </h1>
            <div className="flex gap-3 items-center flex-wrap">
              <CosmicSearch onSearch={handleSearch} />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddUser}
                className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2 px-4 py-2 rounded-xl shadow-md font-semibold transition"
              >
                <FiPlus /> Nuevo Usuario
              </motion.button>
            </div>
          </header>

          {/* Tabla de usuarios */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white/10 text-indigo-200 uppercase text-sm">
                <tr>
                  <th className="p-3">Nombre</th>
                  <th className="p-3">Identificación</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Rol</th>
                  <th className="p-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-white/10 hover:bg-white/10 transition"
                    onDoubleClick={() => handleRowDoubleClick(u)}
                  >
                    <td className="p-3">{u.nombre_completo}</td>
                    <td className="p-3 text-gray-300">
                      {u.identificacion_fiscal}
                    </td>
                    <td className="p-3 text-gray-300">{u.email}</td>
                    <td className="p-3">
                      <RoleBadge roleId={u.rol_id} />
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleDelete(u)}
                        className="text-red-400 hover:text-red-600 transition"
                      >
                        <FiTrash />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel y mensajes */}
        <AnimatePresence>
          {isEditing && (
            <EditGlassPanel
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              setIsEditing={setIsEditing}
              selectedUser={selectedUser}
              handleDelete={handleDelete}
            />
          )}
          {statusMessage && (
            <StatusMessage
              message={statusMessage}
              onClose={() => setStatusMessage(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
