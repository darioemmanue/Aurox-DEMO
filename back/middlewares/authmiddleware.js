import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/Users.Models.js";
dotenv.config();

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Agregar usuario a la request, excluyendo password
      const user = await User.findByPk(decoded.id);
      if (!user) {
        return res.status(401).json({ message: "Usuario no encontrado." });
      }

      req.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        identification: user.identification,
        rol_id: user.rol_id,
      };

      next();
    } catch (error) {
      return res.status(401).json({ message: "Token inválido." });
    }
  } else {
    return res.status(401).json({ message: "No se proporcionó token." });
  }
};
