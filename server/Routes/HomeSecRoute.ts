
import express from "express";
import { createHomeSection, deleteHomeSection, getHomeSections, updateHomeSection} from "../Controllers";
// import path from "path";
// import { uploadProductImages } from "../Middleware.ts/Upload";

const router = express.Router();


router.post("/", createHomeSection)
router.get("/getHomeSec", getHomeSections);
router.put("/:id", updateHomeSection);
router.delete("/:id", deleteHomeSection);

export { router as homeSecRoutes};
