// controllers/stock/Inventario.Controller.js
import Inventario from "../../models/stock/Inventario.Model.js";
import { Op } from "sequelize";

// Obtener inventario con búsqueda, paginación y orden
export const getInventario = async (req, res) => {
  try {
    const {
      search,
      page = 1,
      limit = 999999, // permite traer todo el inventario
      sort = "id",
      order = "ASC",
    } = req.query;

    const offset = (page - 1) * limit;

    let where = {};

    if (search) {
      where = {
        [Op.or]: [
          { producto_id: { [Op.like]: `%${search}%` } },
          { ubicacion_id: { [Op.like]: `%${search}%` } },
          { cantidad_disponible: { [Op.like]: `%${search}%` } },
          { ultima_actualizacion: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const inventario = await Inventario.findAll({
      where,
      order: [[sort, order]],
      offset: Number(offset),
      limit: Number(limit),
    });

    res.json(inventario);
  } catch (error) {
    console.error("Error al obtener inventario:", error);
    res.status(500).json({ error: "Error al obtener inventario" });
  }
};

export const getInventarioById = async (req, res) => {
  try {
    const inventario = await Inventario.findByPk(req.params.id);
    if (!inventario)
      return res.status(404).json({ msg: "Inventario no encontrado" });

    res.json(inventario);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener inventario por ID" });
  }
};

export const createInventario = async (req, res) => {
  try {
    const newInventario = await Inventario.create(req.body);
    res.status(201).json(newInventario);
  } catch (error) {
    res.status(500).json({ error: "Error al crear inventario" });
  }
};

export const updateInventario = async (req, res) => {
  try {
    const inventario = await Inventario.findByPk(req.params.id);
    if (!inventario)
      return res.status(404).json({ msg: "Inventario no encontrado" });

    const updatedInventario = await inventario.update(req.body);
    res.json(updatedInventario);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar inventario" });
  }
};

export const deleteInventario = async (req, res) => {
  try {
    const inventario = await Inventario.findByPk(req.params.id);
    if (!inventario)
      return res.status(404).json({ msg: "Inventario no encontrado" });

    await inventario.destroy();
    res.json({ msg: "Inventario eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar inventario" });
  }
};
