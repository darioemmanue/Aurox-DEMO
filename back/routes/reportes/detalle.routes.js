import { Router } from "express";
import {
  getDetalleVentas,
  getDetalleVentaById,
  createDetalleVenta,
  updateDetalleVenta,
  deleteDetalleVenta,
} from "../../controllers/reportes/detalle_ventas.Controller.js";

const router = Router();

// ✅ Rutas Detalle
router.get("/", getDetalleVentas);
router.get("/:id", getDetalleVentaById);
router.post("/", createDetalleVenta);
router.put("/:id", updateDetalleVenta);
router.delete("/:id", deleteDetalleVenta);

export default router;
