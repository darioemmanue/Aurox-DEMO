import { useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import ProductService from "../../API/productos.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import { FiPackage, FiEdit, FiTrash, FiX, FiPlus } from "react-icons/fi";

export default function ProductsAdmin() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    sku: "",
    codigo_barras: "",
    precio: "",
  });

  const loadProducts = async () => {
    try {
      const res = await ProductService.getAll();
      setProducts(res);
    } catch (error) {
      console.error("Error al obtener productos", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSearch = async (text) => {
    try {
      if (text.trim() === "") return loadProducts();

      const res = await ProductService.getAll({
        search: text,
      });

      setProducts(res);
    } catch (err) {
      console.error("Error al buscar productos:", err);
    }
  };

  const handleRowDoubleClick = (product) => {
    setSelectedProduct(product);
    setShowMenu(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar producto?")) return;
    await ProductService.delete(id);
    loadProducts();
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
            <h1 className="text-3xl font-bold">Productos</h1>

            <div className="w-72">
              <CosmicSearch onSearch={handleSearch} />
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold shadow flex items-center gap-2"
            >
              <FiPlus /> Agregar Producto
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-5 rounded-xl shadow-lg overflow-hidden **w-full**">
            <div className="max-h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20">
              <table className="w-full text-left text-white">
                <thead className="bg-white/10">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Nombre</th>
                    <th className="p-3">SKU</th>
                    <th className="p-3">Código barras</th>
                    <th className="p-3">Precio venta</th>
                  </tr>
                </thead>
                <tbody>
                  {products?.length > 0 ? (
                    products.map((p) => (
                      <tr
                        key={p.id}
                        className="border-b border-white/10 hover:bg-white/10 cursor-pointer"
                        onDoubleClick={() => handleRowDoubleClick(p)}
                      >
                        <td className="p-3">{p.id}</td>
                        <td className="p-3">{p.nombre}</td>
                        <td className="p-3">{p.sku}</td>
                        <td className="p-3">{p.codigo_barras}</td>
                        <td className="p-3">${p.precio_venta}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center p-4">
                        No hay productos.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {showMenu && selectedProduct && (
            <div className="flex flex-col mt-2 bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl p-4 border border-white/10 **w-full**">
              <h3 className="text-white font-bold text-xl mb-2 flex items-center gap-2">
                <FiPackage /> Producto seleccionado
              </h3>

              {/* CONTENEDOR DE DESCRIPCIONES MODIFICADO PARA GRID DE 2 COLUMNAS */}
              <div className="flex flex-row justify-center mt-3 grid grid-rows-1 sm:grid-rows-2  gap-x-4 text-sm text-white mb-4">
                {/* Columna 1 */}
                <div className="flex">
                  <p className="me-10 ms-10">
                    <span className="font-semibold text-indigo-300 me-1">
                      Nombre:
                    </span>
                    {selectedProduct.nombre}
                  </p>
                  <p className="me-10">
                    <span className="font-semibold text-indigo-300 me-1">
                      SKU:
                    </span>
                    {selectedProduct.sku}
                  </p>
                  <p className="me-10">
                    <span className="font-semibold text-indigo-300 me-1">
                      Código:
                    </span>
                    {selectedProduct.codigo_barras}
                  </p>
                  <p className="me-10">
                    <span className="font-semibold text-indigo-300 me-1">
                      Precio venta:
                    </span>
                    {selectedProduct.precio_venta}
                  </p>
                </div>

                {/* Columna 2 */}
                <div className="flex space-y-2">
                  <p className="me-21.5 ms-10">
                    <span className="font-semibold text-indigo-300 me-1">
                      Precio lista:
                    </span>
                    {selectedProduct.costo}
                  </p>
                  <p className="me-12">
                    <span className="font-semibold text-indigo-300 me-1">
                      Stock minimo:
                    </span>
                    {selectedProduct.stock_minimo}
                  </p>
                  <p className="me-27">
                    <span className="font-semibold text-indigo-300 me-1">
                      Habilitado:
                    </span>
                    {selectedProduct.habilitado ? "Sí" : "No"}
                  </p>
                  <p className="me-10">
                    <span className="font-semibold text-indigo-300 me-1">
                      Descripción:
                    </span>
                    {selectedProduct.descripcion}
                  </p>
                </div>
              </div>
              {/* FIN DE CONTENEDOR DE DESCRIPCIONES */}

              <div className="flex gap-3 justify-center">
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-xl flex gap-2 items-center">
                  <FiEdit /> Editar
                </button>
                <button
                  onClick={() => handleDelete(selectedProduct.id)}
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
