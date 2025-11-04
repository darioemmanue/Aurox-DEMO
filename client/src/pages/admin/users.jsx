import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import { UserService, AuthService } from "../../API/auth.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import { FiUser, FiEdit, FiTrash, FiX } from "react-icons/fi";
import InputWithIcon from "../../components/InputWithIcon.jsx";
import {
  User,
  CreditCard,
  Mail,
  Lock,
  Settings,
  CheckCircle,
  AlertTriangle,
} from "react-feather";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  const roleOptions = [
    { value: 1, label: "Administrador" },
    { value: 2, label: "Ventas" },
  ];

  const [formData, setFormData] = useState({
    nombre_completo: "",
    identificacion_fiscal: "",
    email: "",
    password: "",
    rol_id: 1,
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await UserService.getAllUsers();
      setUsers(res);
    } catch (err) {
      console.error("Error al obtener usuarios:", err);
    }
  };

  const handleSearch = async (text) => {
    try {
      if (text.trim() === "") {
        loadUsers();
        return;
      }
      const res = await UserService.searchUsers(text);
      setUsers(res);
    } catch (err) {
      console.error("Error al buscar usuarios:", err);
    }
  };

  const handleRowDoubleClick = (user) => {
    setSelectedUser(user);
    setShowMenu(true);
  };

  const handleCloseMenu = () => {
    setShowMenu(false);
    setSelectedUser(null);
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Estás seguro de eliminar este usuario?")) return;
    try {
      await UserService.deleteUser(id);
      await loadUsers();
      handleCloseMenu();
    } catch (err) {
      console.error("Error al eliminar usuario:", err);
    }
  };

  const handleEdit = (user) => {
    setFormData({
      nombre_completo: user.nombre_completo,
      identificacion_fiscal: user.identificacion_fiscal,
      email: user.email,
      password: "",
      rol_id: user.rol_id,
    });
    setShowModal(true);
    handleCloseMenu();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "rol_id" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      await AuthService.register({
        name: formData.nombre_completo,
        email: formData.email,
        password: formData.password,
        identification: formData.identificacion_fiscal,
        rol_id: formData.rol_id,
      });

      setStatusMessage({
        type: "success",
        text: "Usuario registrado con éxito",
      });
      setShowModal(false);
      setFormData({
        nombre_completo: "",
        identificacion_fiscal: "",
        email: "",
        password: "",
        rol_id: 1,
      });
      await loadUsers();
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err.response?.data?.message || "Error al registrar usuario",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="relative min-h-screen  max-h-screen flex flex-col w-full">
        {/* Fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center max-h-screen bg-no-repeat"
          style={{ backgroundImage: "url('/azul-marino.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 p-4 text-white flex flex-col gap-6">
          {/* Header */}
          <div className="flex flex-wrap justify-between items-center mt-5 gap-4">
            <h1 className="text-3xl font-bold">Usuarios</h1>
            <div className="w-72">
              <CosmicSearch onSearch={handleSearch} />
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold shadow"
            >
              Agregar Usuario
            </button>
          </div>

          {/* Tabla con altura fija */}
          <div className="bg-white/10 backdrop-blur-lg p-5 rounded-xl shadow-lg overflow-hidden">
            <div className="max-h-[330px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              <table className="w-full text-left text-white">
                <thead className="bg-white/10">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Nombre Completo</th>
                    <th className="p-3">Identificación Fiscal</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length > 0 ? (
                    users.map((u) => (
                      <tr
                        key={u.id}
                        className="border-b border-white/10 hover:bg-white/10 cursor-pointer"
                        onDoubleClick={() => handleRowDoubleClick(u)}
                      >
                        <td className="p-3">{u.id}</td>
                        <td className="p-3">{u.nombre_completo}</td>
                        <td className="p-3">{u.identificacion_fiscal}</td>
                        <td className="p-3">{u.email}</td>
                        <td className="p-3">
                          {roleOptions.find((r) => r.value === u.rol_id)?.label}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="text-center p-4" colSpan="5">
                        No hay usuarios registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Panel usuario seleccionado */}
          {showMenu && selectedUser && (
            <div className="flex flex-col mt-3 overflow-x-auto bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl p-6 animate-fadeIn border border-white/10">
              <h3 className="text-white font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-indigo-400">
                  <FiUser />
                </span>{" "}
                Usuario seleccionado
              </h3>

              <div className="flex items-start justify-between gap-8">
                <div className="text-sm text-white space-y-2">
                  <p>
                    <span className="font-semibold text-indigo-300">
                      Nombre:
                    </span>{" "}
                    {selectedUser.nombre_completo}
                  </p>
                  <p>
                    <span className="font-semibold text-indigo-300">
                      Identificación:
                    </span>{" "}
                    {selectedUser.identificacion_fiscal}
                  </p>
                  <p>
                    <span className="font-semibold text-indigo-300">
                      Email:
                    </span>{" "}
                    {selectedUser.email}
                  </p>
                </div>

                <div className="flex gap-3">
                  {/* Editar */}
                  <button
                    onClick={() => handleEdit(selectedUser)}
                    className="cursor-pointer bg-gradient-to-b from-blue-500 to-blue-600 shadow-[0px_4px_32px_0_rgba(59,130,246,.60)] px-6 py-3 rounded-xl border border-blue-400 text-white font-medium group/edit relative"
                  >
                    <div className="relative overflow-hidden">
                      <p className="flex items-center gap-1 group-hover/edit:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                        <FiEdit /> Editar
                      </p>
                      <p className="absolute top-7 left-0 flex items-center gap-1 group-hover/edit:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                        <FiEdit /> Editar
                      </p>
                    </div>
                  </button>

                  {/* Eliminar */}
                  <button
                    onClick={() => handleDelete(selectedUser.id)}
                    className="cursor-pointer bg-gradient-to-b from-red-500 to-red-600 shadow-[0px_4px_32px_0_rgba(239,68,68,.60)] px-6 py-3 rounded-xl border border-red-400 text-white font-medium group/delete relative"
                  >
                    <div className="relative overflow-hidden">
                      <p className="flex items-center gap-1 group-hover/delete:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                        <FiTrash /> Eliminar
                      </p>
                      <p className="absolute top-7 left-0 flex items-center gap-1 group-hover/delete:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                        <FiTrash /> Eliminar
                      </p>
                    </div>
                  </button>

                  {/* Cancelar */}
                  <button
                    onClick={() => setShowMenu(false)}
                    className="cursor-pointer bg-gradient-to-b from-gray-500 to-gray-600 shadow-[0px_4px_32px_0_rgba(107,114,128,.60)] px-6 py-3 rounded-xl border border-gray-400 text-white font-medium group/cancel relative"
                  >
                    <div className="relative overflow-hidden">
                      <p className="flex items-center gap-1 group-hover/cancel:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                        <FiX /> Cancelar
                      </p>
                      <p className="absolute top-7 left-0 flex items-center gap-1 group-hover/cancel:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                        <FiX /> Cancelar
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}
          {showModal && (
            <div className="fixed inset-0 z-50 bg-gray-900/70 backdrop-blur-sm flex justify-center items-center p-4 animate-fadeIn">
              <div className="bg-white rounded-3xl p-6 sm:p-10 w-full max-w-lg shadow-2xl relative text-gray-800 border border-gray-100/50 animate-scaleIn">
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-5 right-5 text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-300"
                  aria-label="Cerrar modal"
                >
                  x
                </button>

                <div className="flex flex-col items-center mb-8">
                  <div className="bg-indigo-100 p-3 rounded-full mb-4">
                    <User className="w-8 h-8 text-indigo-600" strokeWidth={2} />
                  </div>
                  <h2 className="text-4xl font-extrabold text-center text-gray-900 tracking-tight">
                    Registro de Usuario 🚀
                  </h2>
                  <p className="text-md text-gray-500 mt-2 font-light">
                    Completa los datos para crear un nuevo perfil.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {statusMessage && (
                    <div
                      className={`p-4 rounded-xl flex items-start gap-3 transition-all duration-300 shadow-md ${
                        statusMessage.type === "success"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                      role="alert"
                    >
                      {statusMessage.type === "success" ? (
                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-500" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-500" />
                      )}
                      <p className="font-medium text-sm">
                        {statusMessage.text}
                      </p>
                    </div>
                  )}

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
                    label="Contraseña"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    icon={Lock}
                    required
                  />

                  <InputWithIcon
                    id="rol_id"
                    label="Rol de Usuario"
                    name="rol_id"
                    value={formData.rol_id}
                    onChange={handleChange}
                    icon={Settings}
                    isSelect={true}
                    options={roleOptions}
                    required
                  />

                  <button
                    type="submit"
                    className="group relative bg-indigo-600 text-white font-bold text-lg py-3 rounded-xl transition duration-300 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 shadow-lg hover:shadow-xl mt-4 overflow-hidden"
                    disabled={isSubmitting}
                  >
                    <div className="relative overflow-hidden">
                      <span className="opacity-100 transition-transform duration-300 ease-out group-hover:-translate-y-full">
                        Registrar
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
                        Registrar Usuario
                      </span>
                    </div>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
