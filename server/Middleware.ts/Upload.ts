import multer from "multer";
import path from "path";
import { Request } from "express";
import { sanitizeFileName } from "../Utils/FileHelpers";
import { BASE_PATH } from "../config";


// Configure disk storage
const imageStorage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, "assets"); // save into assets folder
  },
  filename: function (req, file, cb) {
    const baseName = sanitizeFileName(req.body.name || file.originalname);
    cb(null, baseName + "-" + Date.now() + path.extname(file.originalname));
  },
});

// Multer uploader instance
const upload = multer({
  storage: imageStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // max 5MB
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif/;
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Export specialized upload middlewares
export const uploadProductImages = upload.array("imageUrl", 5);

// Helper to map files into URLs
export const mapFileUrls = (req: Request, fieldName = "imageUrl"): string[] => {
  if (!req.files) return [];

  const files = req.files as Express.Multer.File[];
  return files.map((file) => BASE_PATH + file.filename);
};
