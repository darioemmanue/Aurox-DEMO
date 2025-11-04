import express from "express";
import dotenv from "dotenv";
import cors from "cors";
// Importaciones de la configuración de la DB y rutas
// 1. Revisa la ruta de conexión a la DB
import { connectDB } from "./db/db.js"; // <- Ajuste la ruta a 'config/db.js' (asumido por la estructura anterior)
import authRoutes from "./routes/login.routes.js";
import userRoutes from "./routes/usuarios.routes.js";
import productRoutes from "./routes/productos.routes.js";
import proveedorRoutes from "./routes/proveedores.routes.js";
import InventarioRoutes from "./routes/reportes/inventario.routes.js";
import MovimientosRoutes from "./routes/reportes/movimientos.routes.js";
import LotesRoutes from "./routes/reportes/lotes.routes.js";
import DetalleRoutes from "./routes/reportes/detalle.routes.js";

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// VITAL: Middleware para leer el cuerpo de las peticiones
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // <-- ESTA LÍNEA FALTABA

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/products", productRoutes);

app.use("/api/proveedores", proveedorRoutes);

app.use("/api/inventario", InventarioRoutes);

app.use("/api/movimientos", MovimientosRoutes);

app.use("/api/lotes", LotesRoutes);

app.use("/api/detalle-ventas", DetalleRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Backend corriendo y conectado a MySQL!");
});

// ------------------------------------------------------------------
// Iniciar servidor
// ------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});
