import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel,
  deleteProductByIdModel
} from "../models/product.model.js";

export async function getAllProductsService() {
  return await getAllProductsModel();
}

export async function getProductByIdService(id) {
  return await getProductByIdModel(id);
}

export async function createProductService(product) {
  return await createProductModel(product);
}

export async function deleteProductByIdService(id) {
  return await deleteProductByIdModel(id);
}