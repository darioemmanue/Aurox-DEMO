import { DataTypes } from "sequelize";
import bcrypt from "bcryptjs";
import { sequelize } from "../db/db.js"; // Asegúrate de que esta ruta sea correcta

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    // Nota: El campo 'name' del modelo se mapea a 'nombre_completo'
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "nombre_completo", // Mapeo explícito a nombre_completo
    },
    // *** CAMBIO: Añadir el campo identificacion_fiscal ***
    identification: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true, // Asumimos que la identificación fiscal debe ser única
      field: "identificacion_fiscal", // Mapeo explícito
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    // Nota: El campo 'password' del modelo se mapea a 'password_hash'
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "password_hash", // Mapeo explícito a password_hash
    },
    // Añadir campo 'rol_id' del modelo
    rol_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    // *** CORRECCIÓN CRÍTICA: Cambiar el nombre de la tabla a 'usuarios' ***
    tableName: "usuarios",
    // *** CORRECCIÓN DEL ERROR DE DATETIME: Deshabilitar timestamps ***
    timestamps: false,
  }
);

// Hook: Hashear la contraseña antes de guardar (solo si es nueva o modificada)
User.beforeCreate(async (user) => {
  if (user.password) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
  }
});

// Método de instancia para comparar contraseñas (uso en el login)
User.prototype.comparePassword = function (candidatePassword) {
  // Asegúrate de usar 'this.password' (el campo de la instancia del modelo)
  return bcrypt.compare(candidatePassword, this.password);
};

export default User;
