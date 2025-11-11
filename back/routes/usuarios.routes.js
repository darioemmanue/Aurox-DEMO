import express from "express";
import userController from "../controllers/Usuarios.controller.js";

const router = express.Router();

// ✅ Primero las rutas específicas
router.get("/", userController.getUsers);
router.get("/search", userController.searchUsers);

// ✅ Luego las rutas con parámetros
router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

export default router;
