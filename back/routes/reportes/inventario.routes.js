import { Router } from "express";
import {
  getInventario,
  getInventarioById,
  createInventario,
  updateInventario,
  deleteInventario,
} from "../../controllers/reportes/Inventario.Controller.js";

const router = Router();

// ✅ Rutas Inventario
router.get("/", getInventario);
router.get("/:id", getInventarioById);
router.post("/", createInventario);
router.put("/:id", updateInventario);
router.delete("/:id", deleteInventario);

export default router;
