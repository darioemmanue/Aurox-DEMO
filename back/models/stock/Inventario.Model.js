import { DataTypes } from "sequelize";
import { sequelize } from "../../db/db.js";

const Inventario = sequelize.define(
  "inventario",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ubicacion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cantidad_disponible: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ultima_actualizacion: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "inventario_stock",
    timestamps: false,
    indexes: [], // Evita que Sequelize cree índices extra
  }
);

export default Inventario;
