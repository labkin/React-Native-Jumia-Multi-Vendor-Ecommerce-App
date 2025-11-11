import express from "express";


import { uploadProductImages } from "../Middleware.ts/Upload";
import { createDealsCategory, getAllDealsCat } from "../Controllers";

const router = express.Router();


// Create category (with optional image upload)
router.post("/", uploadProductImages, createDealsCategory);
router.get('/getAllDealsCat', getAllDealsCat);

/*// Get category with sections + items
router.get("/:id", getCategoryWithSections);

// Get paginated products for a category
router.get("/:id/products", getCategoryProductList);

// Update category
router.put("/:id", uploadProductImages, updateCategory);

// Delete category
router.delete("/:id", deleteCategory);
*/

export {router as DealsCategoryRoute}