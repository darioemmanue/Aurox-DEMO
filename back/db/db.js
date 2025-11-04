// connectDB.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false,
    port: 3306,
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión a MySQL establecida correctamente.");
    // ❌ NO ejecutar sequelize.sync() para tablas existentes con índices complejos
  } catch (error) {
    console.error("❌ Error de conexión a la base de datos:", error.message);
    process.exit(1);
  }
};

export { sequelize, connectDB };
