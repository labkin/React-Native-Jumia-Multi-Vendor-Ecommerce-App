import express from "express";

import { createCategory, deleteCategory, getAllCategories, 
    // getCategoryProductList, getCategorySections,
     updateCategory 
} from "../Controllers";
import { uploadProductImages } from "../Middleware.ts/Upload";

const router = express.Router();


// Create category (with optional image upload)
router.post("/", uploadProductImages, createCategory);

router.get('/getAllCat', getAllCategories);

// Get category with sections + items
// router.get("/:id", getCategorySections);

// Get paginated products for a category
// router.get("/:id/products", getCategoryProductList);

// Update category
router.put("/:id", uploadProductImages, updateCategory);

// Delete category
router.delete("/:id", deleteCategory);

export {router as CategoryRoute}