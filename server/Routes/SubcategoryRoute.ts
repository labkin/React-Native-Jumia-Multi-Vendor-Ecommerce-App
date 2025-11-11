import express from "express";
import multer from "multer";
import { createSubCategory, deleteSubCategory, getSubCategoriesByCategoryAndSection, updateSubCategory } from "../Controllers";
import { uploadProductImages } from "../Middleware.ts/Upload";


const router = express.Router();
// const upload = multer({ dest: "uploads/" });


router.post("/", uploadProductImages, createSubCategory);
router.get("/", getSubCategoriesByCategoryAndSection);
router.put("/:id", uploadProductImages, updateSubCategory);
router.delete("/:id", deleteSubCategory);

export {router as SubcategoryRoute}