import DetalleVenta from "../../models/stock/detalleVenta.Models.js";
import { Op } from "sequelize";

// ✅ Obtener detalles con búsqueda, paginación y orden
export const getDetalleVentas = async (req, res) => {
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
          { id: { [Op.like]: `%${search}%` } },
          { orden_id: { [Op.like]: `%${search}%` } },
          { producto_id: { [Op.like]: `%${search}%` } },
          { cantidad: { [Op.like]: `%${search}%` } },
          { precio_unitario: { [Op.like]: `%${search}%` } },
          { impuesto_unitario: { [Op.like]: `%${search}%` } },
          { descuento_unitario: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const detalles = await DetalleVenta.findAll({
      where,
      order: [[sort, order]],
      offset: parseInt(offset),
      limit: parseInt(limit),
    });

    res.json(detalles);
  } catch (error) {
    console.error("❌ Error al obtener detalles:", error);
    res.status(500).json({ error: "Error al obtener detalles de venta" });
  }
};

// ✅ Obtener un detalle por ID
export const getDetalleVentaById = async (req, res) => {
  try {
    const detalle = await DetalleVenta.findByPk(req.params.id);

    if (!detalle)
      return res.status(404).json({ msg: "Detalle de venta no encontrado" });

    res.json(detalle);
  } catch (error) {
    console.error("❌ Error al obtener detalle por ID:", error);
    res.status(500).json({ error: "Error al obtener detalle" });
  }
};

// ✅ Crear un detalle
export const createDetalleVenta = async (req, res) => {
  try {
    const newDetalle = await DetalleVenta.create(req.body);
    res.status(201).json(newDetalle);
  } catch (error) {
    console.error("❌ Error al crear detalle:", error);
    res.status(500).json({ error: "Error al crear detalle de venta" });
  }
};

// ✅ Actualizar un detalle
export const updateDetalleVenta = async (req, res) => {
  try {
    const detalle = await DetalleVenta.findByPk(req.params.id);
    if (!detalle)
      return res.status(404).json({ msg: "Detalle de venta no encontrado" });

    const updatedDetalle = await detalle.update(req.body);
    res.json(updatedDetalle);
  } catch (error) {
    console.error("❌ Error al actualizar detalle:", error);
    res.status(500).json({ error: "Error al actualizar detalle" });
  }
};

// ✅ Eliminar un detalle
export const deleteDetalleVenta = async (req, res) => {
  try {
    const detalle = await DetalleVenta.findByPk(req.params.id);
    if (!detalle)
      return res.status(404).json({ msg: "Detalle de venta no encontrado" });

    await detalle.destroy();
    res.json({ msg: "Detalle de venta eliminado" });
  } catch (error) {
    console.error("❌ Error al eliminar detalle:", error);
    res.status(500).json({ error: "Error al eliminar detalle" });
  }
};
