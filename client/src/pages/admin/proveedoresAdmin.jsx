// Página admin de Proveedores basada en ProductsAdmin
import { useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import ProveedorService from "../../API/proveedores.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import { FiUser, FiEdit, FiTrash, FiX, FiPlus } from "react-icons/fi";

export default function ProveedoresAdmin() {
  const [proveedores, setProveedores] = useState([]);
  const [showMenu, setShowMenu] = useState(false);
  const [selectedProv, setSelectedProv] = useState(null);

  const loadProveedores = async () => {
    try {
      const res = await ProveedorService.getAll();
      setProveedores(res);
    } catch (error) {
      console.error("Error al obtener proveedores", error);
    }
  };

  useEffect(() => {
    loadProveedores();
  }, []);

  const handleSearch = async (text) => {
    try {
      if (text.trim() === "") return loadProveedores();

      const res = await ProveedorService.getAll({ search: text });
      setProveedores(res);
    } catch (err) {
      console.error("Error al buscar proveedores:", err);
    }
  };

  const handleRowDoubleClick = (prov) => {
    setSelectedProv(prov);
    setShowMenu(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar proveedor?")) return;
    await ProveedorService.delete(id);
    loadProveedores();
    setShowMenu(false);
  };

  return (
    <Layout>
      <div className="relative min-h-screen max-h-screen flex flex-col w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/azul-marino.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 p-4 text-white flex flex-col gap-6">
          <div className="flex flex-wrap justify-between items-center mt-5 gap-4">
            <h1 className="text-3xl font-bold">Proveedores</h1>

            <div className="w-72">
              <CosmicSearch onSearch={handleSearch} />
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold shadow flex items-center gap-2">
              <FiPlus /> Agregar Proveedor
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-5 rounded-xl shadow-lg overflow-hidden">
            <div className="max-h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20">
              <table className="w-full text-left text-white">
                <thead className="bg-white/10">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Nombre</th>
                    <th className="p-3">RUC/NIT</th>
                    <th className="p-3">Teléfono</th>
                    <th className="p-3">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {proveedores?.length > 0 ? (
                    proveedores.map((p) => (
                      <tr
                        key={p.id}
                        className="border-b border-white/10 hover:bg-white/10 cursor-pointer"
                        onDoubleClick={() => handleRowDoubleClick(p)}
                      >
                        <td className="p-3">{p.id}</td>
                        <td className="p-3">{p.nombre_proveedor}</td>
                        <td className="p-3">{p.ruc_o_nit}</td>
                        <td className="p-3">{p.telefono}</td>
                        <td className="p-3">{p.email}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center p-4">
                        No hay proveedores.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {showMenu && selectedProv && (
            <div className="flex flex-col mt-2 bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl p-4 border border-white/10">
              <h3 className="text-white font-bold text-xl mb-2 flex items-center gap-2">
                <FiUser /> Proveedor seleccionado
              </h3>

              <div className="grid grid-cols-2 gap-4 text-sm text-white mb-4">
                <p>
                  <span className="font-semibold text-indigo-300">
                    Nombre:{" "}
                  </span>
                  {selectedProv.nombre_proveedor}
                </p>
                <p>
                  <span className="font-semibold text-indigo-300">
                    RUC/NIT:{" "}
                  </span>
                  {selectedProv.ruc_o_nit}
                </p>
                <p>
                  <span className="font-semibold text-indigo-300">
                    Dirección:{" "}
                  </span>
                  {selectedProv.direccion_fiscal}
                </p>
                <p>
                  <span className="font-semibold text-indigo-300">
                    Teléfono:{" "}
                  </span>
                  {selectedProv.telefono}
                </p>
                <p>
                  <span className="font-semibold text-indigo-300">Email: </span>
                  {selectedProv.email}
                </p>
              </div>

              <div className="flex gap-3 justify-center">
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-xl flex gap-2 items-center">
                  <FiEdit /> Editar
                </button>
                <button
                  onClick={() => handleDelete(selectedProv.id)}
                  className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-xl flex gap-2 items-center"
                >
                  <FiTrash /> Eliminar
                </button>
                <button
                  onClick={() => setShowMenu(false)}
                  className="bg-gray-600 hover:bg-gray-700 px-6 py-2 rounded-xl flex gap-2 items-center"
                >
                  <FiX /> Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
