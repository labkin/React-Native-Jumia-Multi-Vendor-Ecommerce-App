import express from "express";
import { createTabNavCategory, deleteTabNavCategory, getProductsByTabNavCategory, getTabNavCategoryTree, updateTabNavCategory } from "../Controllers";
import { uploadProductImages } from "../Middleware.ts/Upload";

const router = express.Router();



// Create new tab nav category
router.post("/", uploadProductImages, createTabNavCategory);

// update tab nav category
router.put("/:id", uploadProductImages, updateTabNavCategory);

// Get all tab nav categories (flat)
// router.get("/", getTabNavCategoryTree);
router.get("/tree", getTabNavCategoryTree);

// Get full nested tree from parent
// router.get("/:id/tree", getTabNavCategoryTree);
router.get("/tree/:parentId", getTabNavCategoryTree);
// router.get("/tree/:parentId?", getTabNavCategoryTree);

// Get products under a specific tab nav category
router.get("/:id/products", getProductsByTabNavCategory);


// Delete a tab nav category
router.delete("/:id", deleteTabNavCategory);

export {router as TabCategoryRoutes };
