import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductByIdService
} from "../services/product.service.js";

export async function getAllProducts(req, res, next) {
  try {
    const result = await getAllProductsService();
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getProductById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const product = await getProductByIdService(id);

    if (!product) return res.status(404).json({ error: "Producto no encontrado" });

    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    const { id, nombre, categoria, precio } = req.body;

    if (!id || !nombre || !categoria || !precio) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const newProduct = await createProductService({ id, nombre, categoria, precio });

    res.status(201).json({ mensaje: "Producto creado", data: newProduct });
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = await deleteProductByIdService(id);

    if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });

    res.json({ mensaje: "Producto eliminado" });
  } catch (err) {
    next(err);
  }
}