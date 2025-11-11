// models/Category.ts
import mongoose, { Schema, Document } from "mongoose";

type catTypeParams = "dealCat" | "homeCat" | "featuredCat" 
export interface ICategory extends Document {
  name: string;
  slug: string;
  imageUrl: String[],      // array of full-size image URLs
  thumbnailUrl:String [],  // array of auto-generated thumbnails
  catType: catTypeParams
  headerColor?: string;
  metadata?: {
    totalProducts?: number;
    subcategoryCount?: number;
    lastUpdated?: Date;
  };
}


const CategorySchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    imageUrl: [{ type: String, required: true }],
    thumbnailUrl: [{ type: String }],
    catType: {type: String, enum: ["dealCat", "homeCat", "featuredCat"] },
    // headerColor: { type: String },
    metadata: {
      totalProducts: Number,
      subcategoryCount: Number,
      lastUpdated: Date,
    },
  },
  { timestamps: true }
);

export const Category = mongoose.model<ICategory>("Category", CategorySchema);
