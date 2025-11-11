import path from "path";
import sharp from "sharp";
import { sanitizeFileName } from "../Utils/FileHelpers";
import { BASE_PATH } from "../config";

// Helper to generate thumbnails safely
export const generateThumbnails = async (
  files: Express.Multer.File[]
): Promise<{ imagePaths: string[]; thumbnailPaths: string[] }> => {
  const imagePaths: string[] = [];
  const thumbnailPaths: string[] = [];

  await Promise.all(
    files.map(async (file) => {
      try {
        const originalPath = file.path;

        // Use sanitized filename
        const rawName = path.basename(file.filename, path.extname(file.filename));
        const safeName = sanitizeFileName(rawName);

        // Build thumbnail path
        const thumbFileName = `${safeName}-thumb.jpg`;
        const thumbPath = path.join("assets", thumbFileName);

        // Generate thumbnail
        await sharp(originalPath)
          .resize(300)
          .jpeg({ quality: 70 })
          .toFile(thumbPath);

        // Push URLs
        imagePaths.push(BASE_PATH + file.filename);
        thumbnailPaths.push(BASE_PATH + thumbFileName);
      } catch (err) {
        console.error(`Failed to process thumbnail for ${file.originalname}:`, err);
      }
    })
  );

  return { imagePaths, thumbnailPaths };
};
