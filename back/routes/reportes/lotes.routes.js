import { Router } from "express";
import {
  getLotes,
  getLoteById,
  createLote,
  updateLote,
  deleteLote,
} from "../../controllers/reportes/Lotes.Controller.js";

const router = Router();

// ✅ Rutas Lotes
router.get("/", getLotes);
router.get("/:id", getLoteById);
router.post("/", createLote);
router.put("/:id", updateLote);
router.delete("/:id", deleteLote);

export default router;
