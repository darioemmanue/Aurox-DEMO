import User from "../models/Users.Models.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();

// 🔐 Generador de token JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

export default {
  login: async (req, res) => {
    const { email, password } = req.body;

    try {
      const user = await User.findOne({ where: { email } });
      if (!user)
        return res.status(401).json({ message: "Credenciales inválidas." });

      const isMatch = await user.comparePassword(password);
      if (!isMatch)
        return res.status(401).json({ message: "Credenciales inválidas." });

      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        identification: user.identification,
        rol_id: user.rol_id,
        token: generateToken(user.id),
        message: "¡Login exitoso!",
      });
    } catch (error) {
      res.status(500).json({
        message: "Error en el servidor durante el login.",
        error: error.message,
      });
    }
  },

  registerUser: async (req, res) => {
    const { name, email, password, identification, rol_id } = req.body;

    try {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser)
        return res
          .status(400)
          .json({ message: "El correo ya está registrado." });

      const newUser = await User.create({
        name,
        email,
        password,
        identification,
        rol_id,
      });

      res.status(201).json({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        identification: newUser.identification,
        rol_id: newUser.rol_id,
        message: "Usuario creado exitosamente.",
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error al crear usuario.", error: error.message });
    }
  },

  me: async (req, res) => {
    try {
      res.json({
        user: req.user,
        message: "Datos del usuario obtenidos correctamente.",
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error al obtener usuario.", error: error.message });
    }
  },
};
