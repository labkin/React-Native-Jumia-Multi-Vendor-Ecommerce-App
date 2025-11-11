// models/Brand.ts
import mongoose, { Schema, Document } from "mongoose";
import { ICategory } from "./CategorySchema";
import { ICategorySection } from "./CategorySectionSchema";

export interface IBrand extends Document {
  name: string;
  slug: string;
  // description?: string;
  // isVerified?: boolean;       // 🔹 Added to match frontend
  imageUrl?: string[];          // 🔹 Required (frontend requires it)
  // storeUrl?: string;
  category: ICategory["_id"];
  section?: ICategorySection["_id"];
}

const BrandSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    // description: { type: String },
    // isVerified: { type: Boolean, default: false },
    imageUrl: [{ type: String}],
    // storeUrl: { type: String },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    section: { type: Schema.Types.ObjectId, ref: "Section"},
  },
  { timestamps: true }
);

export const Brand = mongoose.model<IBrand>("Brand", BrandSchema);
