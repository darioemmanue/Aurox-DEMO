import { useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import { ProductService } from "../../API/productos.API.js";
import CosmicSearch from "../../components/shearch/shearchBar.jsx";
import Tooltip from "../../components/shearch/reportesChange.jsx";

import Inventario from "../../components/reportes/inventarioPage.jsx";
import Movimientos from "../../components/reportes/movimientosPage.jsx";
import Lotes from "../../components/reportes/lotesPage.jsx";
import Ventas from "../../components/reportes/ventasPage.jsx";

export default function ReportesAdmin() {
  const [products, setProducts] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  const loadProducts = async () => {
    try {
      const res = await ProductService.getAllProducts();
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

      const res = await ProductService.getAll({ search: text });
      setProducts(res);
    } catch (err) {
      console.error("Error al buscar productos:", err);
    }
  };

  const renderSelectedReport = () => {
    switch (selectedReport) {
      case "inventario":
        return <Inventario />;
      case "movimientos":
        return <Movimientos />;
      case "lotes":
        return <Lotes />;
      case "ventas":
        return <Ventas />;
      default:
        return <p className="text-white mt-5">Selecciona un reporte 👆</p>;
    }
  };

  return (
    <Layout>
      <div className="relative min-h-screen flex flex-col w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/azul-marino.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 p-6 text-white flex flex-col gap-6">
          <div className="flex flex-wrap justify-between items-center mt-5 gap-4">
            <h1 className="text-3xl font-bold">Reportes de Productos</h1>
            <Tooltip onSelect={setSelectedReport} />
            <div className="w-80">
              <CosmicSearch onSearch={handleSearch} />
            </div>
          </div>

          {/* Aquí se muestra el componente seleccionado */}
          <div className="mt-6">{renderSelectedReport()}</div>
        </div>
      </div>
    </Layout>
  );
}
