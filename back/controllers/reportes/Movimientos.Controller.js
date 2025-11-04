import Movimientos from "../../models/stock/Movimientos.Model.js";
import { Op } from "sequelize";

// Obtener movimientos con búsqueda, paginación y orden
export const getMovimientos = async (req, res) => {
  try {
    const {
      search, // parámetro único para búsqueda
      page = 1,
      limit = 10,
      sort = "id",
      order = "ASC",
    } = req.query;

    const offset = (page - 1) * limit;

    let where = {};

    if (search) {
      where = {
        [Op.or]: [
          { producto_id: { [Op.like]: `%${search}%` } },
          { lote_serie_id: { [Op.like]: `%${search}%` } },
          { ubicacion_origen_id: { [Op.like]: `%${search}%` } },
          { ubicacion_destino_id: { [Op.like]: `%${search}%` } },
          { cantidad_afectada: { [Op.like]: `%${search}%` } },
          { fecha_movimiento: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const movimientos = await Movimientos.findAll({
      where,
      order: [[sort, order]],
      offset: parseInt(offset),
      limit: parseInt(limit),
    });

    res.json(movimientos);
  } catch (error) {
    console.error("Error al obtener movimientos:", error);
    res.status(500).json({ error: "Error al obtener movimientos" });
  }
};

// Obtener movimiento por ID
export const getMovimientoById = async (req, res) => {
  try {
    const movimiento = await Movimientos.findByPk(req.params.id);
    if (!movimiento)
      return res.status(404).json({ msg: "Movimiento no encontrado" });

    res.json(movimiento);
  } catch (error) {
    console.error("Error al obtener movimiento por ID:", error);
    res.status(500).json({ error: "Error al obtener movimiento por ID" });
  }
};

// Crear movimiento
export const createMovimiento = async (req, res) => {
  try {
    const newMovimiento = await Movimientos.create(req.body);
    res.status(201).json(newMovimiento);
  } catch (error) {
    console.error("Error al crear movimiento:", error);
    res.status(500).json({ error: "Error al crear movimiento" });
  }
};

// Actualizar movimiento
export const updateMovimiento = async (req, res) => {
  try {
    const movimiento = await Movimientos.findByPk(req.params.id);
    if (!movimiento)
      return res.status(404).json({ msg: "Movimiento no encontrado" });

    const updatedMovimiento = await movimiento.update(req.body);
    res.json(updatedMovimiento);
  } catch (error) {
    console.error("Error al actualizar movimiento:", error);
    res.status(500).json({ error: "Error al actualizar movimiento" });
  }
};

// Eliminar movimiento
export const deleteMovimiento = async (req, res) => {
  try {
    const movimiento = await Movimientos.findByPk(req.params.id);
    if (!movimiento)
      return res.status(404).json({ msg: "Movimiento no encontrado" });

    await movimiento.destroy();
    res.json({ msg: "Movimiento eliminado" });
  } catch (error) {
    console.error("Error al eliminar movimiento:", error);
    res.status(500).json({ error: "Error al eliminar movimiento" });
  }
};
