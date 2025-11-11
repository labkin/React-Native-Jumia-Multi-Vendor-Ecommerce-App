import express from "express";
import { deleteSectionTemplate, getAllTemplates, seedOrCreateSectionTemplates, updateSectionTemplate,} from "../Controllers";


const router = express.Router();

router.post("/", seedOrCreateSectionTemplates);

router.get('/getAllTemp', getAllTemplates);

router.put("/:id", updateSectionTemplate);

router.delete("/:id", deleteSectionTemplate);

export {router as TemplateRoute}