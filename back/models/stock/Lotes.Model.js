import { DataTypes } from "sequelize";
import { sequelize } from "../../db/db.js";

const Lotes = sequelize.define(
  "lotes",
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
    numero_lote_serie: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fecha_vencimiento: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    costo_lote: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    cantidad_actual: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ubicacion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "lotes_y_series",
    timestamps: false,
    indexes: [], // Evita que Sequelize cree índices extra
  }
);

export default Lotes;
