import Proveedor from "../models/Proveedor.Models.js";
import { Op } from "sequelize";

// Obtener proveedores con búsqueda por OR
export const getProveedores = async (req, res) => {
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
          { nombre_proveedor: { [Op.like]: `%${search}%` } },
          { ruc_o_nit: { [Op.like]: `%${search}%` } },
          { telefono: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const proveedores = await Proveedor.findAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [[sort, order]],
    });

    res.json(proveedores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Obtener proveedor por ID
export const getProveedorById = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id);
    if (!proveedor)
      return res.status(404).json({ msg: "Proveedor no encontrado" });

    res.json(proveedor);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Crear proveedor
export const createProveedor = async (req, res) => {
  try {
    await Proveedor.create(req.body);
    res.json({ msg: "Proveedor creado exitosamente" });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Actualizar proveedor
export const updateProveedor = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id);

    if (!proveedor)
      return res.status(404).json({ msg: "Proveedor no encontrado" });

    await proveedor.update(req.body);
    res.json({ msg: "Proveedor actualizado" });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Eliminar proveedor
export const deleteProveedor = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id);
    if (!proveedor)
      return res.status(404).json({ msg: "Proveedor no encontrado" });

    await proveedor.destroy();
    res.json({ msg: "Proveedor eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
