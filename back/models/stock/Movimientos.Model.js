import { DataTypes } from "sequelize";
import { sequelize } from "../../db/db.js";

const Movimientos = sequelize.define(
  "movimientos",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    fecha_movimiento: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    lote_serie_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    tipo_movimiento: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cantidad_afectada: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ubicacion_origen_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    ubicacion_destino_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    referencia_fiscal: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    observaciones: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "movimientos_stock",
    timestamps: false,
    indexes: [], // Evita que Sequelize cree índices extra
  }
);

export default Movimientos;
