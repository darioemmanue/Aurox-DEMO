import { DataTypes } from "sequelize";
import { sequelize } from "../db/db.js";

const Proveedor = sequelize.define(
  "Proveedor",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre_proveedor: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ruc_o_nit: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    direccion_fiscal: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    telefono: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    created_en: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "proveedores",
    timestamps: false,
  }
);

export default Proveedor;
