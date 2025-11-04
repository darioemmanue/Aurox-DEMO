import User from "../models/Users.Models.js";
import { Op } from "sequelize";

export default {
  // 📑 Obtener todos los usuarios
  getUsers: async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: [
          "id",
          "nombre_completo",
          "identificacion_fiscal",
          "email",
          "rol_id",
        ],
      });

      res.json(users);
    } catch (error) {
      res.status(500).json({
        message: "Error al obtener usuarios.",
        error: error.message,
      });
    }
  },

  // 🔎 Obtener usuario por ID
  getUserById: async (req, res) => {
    const userId = req.params.id;

    try {
      const user = await User.findByPk(userId, {
        attributes: [
          "id",
          "nombre_completo",
          "identificacion_fiscal",
          "email",
          "rol_id",
        ],
      });

      if (!user)
        return res.status(404).json({ message: "Usuario no encontrado." });

      res.json(user);
    } catch (error) {
      res.status(500).json({
        message: "Error al obtener el usuario.",
        error: error.message,
      });
    }
  },

  // 🗑 Eliminar usuario
  deleteUser: async (req, res) => {
    const userId = req.params.id;

    try {
      const deleted = await User.destroy({
        where: { id: userId },
      });

      if (deleted === 0) {
        return res
          .status(404)
          .json({ message: "Usuario no encontrado para eliminar." });
      }

      res.json({ message: "Usuario eliminado exitosamente." });
    } catch (error) {
      res.status(500).json({
        message: "Error al eliminar usuario.",
        error: error.message,
      });
    }
  },
  // 🔍 Buscar usuarios por nombre, email o identificación
  searchUsers: async (req, res) => {
    const { q } = req.query;

    try {
      const users = await User.findAll({
        where: {
          [Op.or]: [
            { nombre_completo: { [Op.like]: `%${q}%` } },
            { email: { [Op.like]: `%${q}%` } },
            { identificacion_fiscal: { [Op.like]: `%${q}%` } },
          ],
        },
        attributes: [
          "id",
          "nombre_completo",
          "identificacion_fiscal",
          "email",
          "rol_id",
        ],
      });

      res.json(users);
    } catch (error) {
      res.status(500).json({
        message: "Error al buscar usuarios.",
        error: error.message,
      });
    }
  },
};
