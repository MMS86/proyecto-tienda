import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
} from "../controllers/product.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);

router.post("/create", authMiddleware, createProduct);
router.delete("/:id", authMiddleware, deleteProduct);

export default router;