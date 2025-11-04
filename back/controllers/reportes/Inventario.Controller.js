import Inventario from "../../models/stock/Inventario.Model.js";
import { Op } from "sequelize";

// Obtener inventario con búsqueda por OR
export const getInventario = async (req, res) => {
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
          { ubicacion_id: { [Op.like]: `%${search}%` } },
          { cantidad_disponible: { [Op.like]: `%${search}%` } },
          { ultima_actualizacion: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const inventario = await Inventario.findAll({ where: where });

    res.json(inventario);
  } catch (error) {
    console.error("Error al obtener inventario:", error);
    res.status(500).json({ error: "Error al obtener inventario" });
  }
};

// Obtener inventario por ID
export const getInventarioById = async (req, res) => {
  try {
    const inventario = await Inventario.findByPk(req.params.id);
    if (!inventario)
      return res.status(404).json({ msg: "Inventario no encontrado" });

    res.json(inventario);
  } catch (error) {
    console.error("Error al obtener inventario por ID:", error);
    res.status(500).json({ error: "Error al obtener inventario por ID" });
  }
};
// Crear inventario
export const createInventario = async (req, res) => {
  try {
    const newInventario = await Inventario.create(req.body);
    res.status(201).json(newInventario);
  } catch (error) {
    console.error("Error al crear inventario:", error);
    res.status(500).json({ error: "Error al crear inventario" });
  }
};
// Actualizar inventario
export const updateInventario = async (req, res) => {
  try {
    const inventario = await Inventario.findByPk(req.params.id);
    if (!inventario)
      return res.status(404).json({ msg: "Inventario no encontrado" });

    const updatedInventario = await inventario.update(req.body);
    res.json(updatedInventario);
  } catch (error) {
    console.error("Error al actualizar inventario:", error);
    res.status(500).json({ error: "Error al actualizar inventario" });
  }
};
// Eliminar inventario
export const deleteInventario = async (req, res) => {
  try {
    const inventario = await Inventario.findByPk(req.params.id);
    if (!inventario)
      return res.status(404).json({ msg: "Inventario no encontrado" });

    await inventario.destroy();
    res.json({ msg: "Inventario eliminado" });
  } catch (error) {
    console.error("Error al eliminar inventario:", error);
    res.status(500).json({ error: "Error al eliminar inventario" });
  }
};
