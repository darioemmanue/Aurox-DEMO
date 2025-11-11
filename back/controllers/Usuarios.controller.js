import User from "../models/Users.Models.js";
import bcrypt from "bcryptjs";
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
  // ✏️ Actualizar usuario
  updateUser: async (req, res) => {
    const userId = req.params.id;
    const { nombre_completo, identificacion_fiscal, email, password, rol_id } =
      req.body;

    try {
      const user = await User.findByPk(userId);
      if (!user)
        return res.status(404).json({ message: "Usuario no encontrado." });

      // ✅ Actualizar campos básicos
      user.name = nombre_completo;
      user.identification = identificacion_fiscal;
      user.email = email;
      user.rol_id = rol_id;

      // ✅ Si vino una contraseña nueva → se hashea
      if (password && password.trim() !== "") {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        user.password = hashedPassword;
      }

      await user.save();

      res.json({ message: "Usuario actualizado correctamente.", user });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al actualizar usuario.",
        error: error.message,
      });
    }
  },
};
