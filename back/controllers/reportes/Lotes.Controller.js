import Lotes from "../../models/stock/Lotes.Model.js";
import { Op } from "sequelize";

// Obtener lotes con búsqueda, paginación y orden
export const getLotes = async (req, res) => {
  try {
    const {
      search,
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
          { numero_lote_serie: { [Op.like]: `%${search}%` } },
          { fecha_vencimiento: { [Op.like]: `%${search}%` } },
          { costo_lote: { [Op.like]: `%${search}%` } },
          { cantidad_actual: { [Op.like]: `%${search}%` } },
          { ubicacion_id: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const lotes = await Lotes.findAll({
      where,
      order: [[sort, order]],
      offset: parseInt(offset),
      limit: parseInt(limit),
    });

    res.json(lotes);
  } catch (error) {
    console.error("Error al obtener lotes:", error);
    res.status(500).json({ error: "Error al obtener lotes" });
  }
};

// Obtener lote por ID
export const getLoteById = async (req, res) => {
  try {
    const lote = await Lotes.findByPk(req.params.id);
    if (!lote) return res.status(404).json({ msg: "Lote no encontrado" });
    res.json(lote);
  } catch (error) {
    console.error("Error al obtener lote por ID:", error);
    res.status(500).json({ error: "Error al obtener lote por ID" });
  }
};

// Crear lote
export const createLote = async (req, res) => {
  try {
    const newLote = await Lotes.create(req.body);
    res.status(201).json(newLote);
  } catch (error) {
    console.error("Error al crear lote:", error);
    res.status(500).json({ error: "Error al crear lote" });
  }
};

// Actualizar lote
export const updateLote = async (req, res) => {
  try {
    const lote = await Lotes.findByPk(req.params.id);
    if (!lote) return res.status(404).json({ msg: "Lote no encontrado" });

    const updatedLote = await lote.update(req.body);
    res.json(updatedLote);
  } catch (error) {
    console.error("Error al actualizar lote:", error);
    res.status(500).json({ error: "Error al actualizar lote" });
  }
};

// Eliminar lote
export const deleteLote = async (req, res) => {
  try {
    const lote = await Lotes.findByPk(req.params.id);
    if (!lote) return res.status(404).json({ msg: "Lote no encontrado" });

    await lote.destroy();
    res.json({ msg: "Lote eliminado" });
  } catch (error) {
    console.error("Error al eliminar lote:", error);
    res.status(500).json({ error: "Error al eliminar lote" });
  }
};
