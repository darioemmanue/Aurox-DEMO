import express from "express";
import authController from "../controllers/Login.controller.js";
import { protect } from "../middlewares/authMiddleware.js"; // ✅ Importar protect

const router = express.Router();

// Registro y login
router.post("/register", authController.registerUser);
router.post("/login", authController.login);

// Ruta protegida
router.get("/me", protect, authController.me);

export default router;
