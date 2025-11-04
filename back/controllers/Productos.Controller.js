import Producto from "../models/Products.Models.js";
import { Op } from "sequelize";

export const getProductos = async (req, res) => {
  try {
    const {
      search, // vamos a usar un solo parámetro de búsqueda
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
          { nombre: { [Op.like]: `%${search}%` } },
          { sku: { [Op.like]: `%${search}%` } },
          { codigo_barras: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const productos = await Producto.findAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [[sort, order]],
    });

    res.json(productos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

export const getProductoById = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto)
      return res.status(404).json({ msg: "Producto no encontrado" });

    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

export const createProducto = async (req, res) => {
  try {
    await Producto.create(req.body);
    res.json({ msg: "Producto creado exitosamente" });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

export const updateProducto = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);

    if (!producto)
      return res.status(404).json({ msg: "Producto no encontrado" });

    await producto.update(req.body);
    res.json({ msg: "Producto actualizado" });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

export const deleteProducto = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto)
      return res.status(404).json({ msg: "Producto no encontrado" });

    await producto.destroy();
    res.json({ msg: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
