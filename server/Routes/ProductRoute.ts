// routes/productRoutes.ts
import express from "express";
import { createProduct, deleteProduct, getProductsByCategory, updateProduct } from "../Controllers";
import path from "path";
import { uploadProductImages } from "../Middleware.ts/Upload";

const router = express.Router();

// router.post("/", createProduct);
// router.post("/", upload.fields([{ name: "imageUrl", maxCount: 1 }]), createProduct);
router.post("/", uploadProductImages, createProduct)
router.get("/", getProductsByCategory);
router.put("/:id", uploadProductImages, updateProduct);
router.delete("/:id", deleteProduct);

export { router as productRoutes};
