import express from "express";
import { createBrand, deleteBrand, getBrandsByCategoryAndSection, updateBrand } from "../Controllers";
import { uploadProductImages } from "../Middleware.ts/Upload";

const router = express.Router();


router.post("/", uploadProductImages, createBrand);
router.get("/", getBrandsByCategoryAndSection);
router.put("/:id", uploadProductImages, updateBrand);
router.delete("/:id", deleteBrand);

export {router as BrandRoute}