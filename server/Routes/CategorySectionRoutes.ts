import express from "express";
import { 
    bulkCreateOrUpsertCategorySections, createCategorySection, 
    deleteCategorySection, 
    // getCategoryProductList,
     getCategorySections, updateCategorySection, 
} from "../Controllers";

const router = express.Router();

// Create section
// router.post("/", createCategorySection);
router.post("/", bulkCreateOrUpsertCategorySections);



// ✅ Fetch sections by category
router.get("/:categoryId", getCategorySections);

// ✅ Fetch paginated products for category
// router.get("/:categoryId/products", getCategoryProductList);
// Update section
router.put("/:id", updateCategorySection);

// Delete section
router.delete("/:id", deleteCategorySection);

export { router as CategorySectionRoute };