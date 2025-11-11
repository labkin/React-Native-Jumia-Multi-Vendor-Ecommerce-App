// models/ProductSchema.ts
import mongoose, { Schema, Document } from "mongoose";
import { ICategory } from "./CategorySchema";
import { IBrand } from "./BrandSchema";
import { ICategorySection } from "./CategorySectionSchema";
import { ISubCategory } from "./SubCategorySchema";
import { ITabNavCategory } from "./TabCategory";
import { IVendor } from "./VendorSchema";

export interface IProduct extends Document {
  name: string;
  slug: string;
  description?: string;
  imageUrl: string[];
  price: number;
  originalPrice?: number;
  discount?: number;
  sku?: string;
  rating?: number;
  reviewCount?: number;
  quantity: number;

  // 🔹 Promotional Logic
  // dealType?: string;
  dealStartDate?: Date;
  dealEndDate?: Date;
  promo_flag?: string[];     // <--- Added for SectionRule filtering
  isFlashSales?: boolean;

  // 🔹 Categorization
  category: ICategory["_id"];
  brand?: IBrand["_id"];
  section?: ICategorySection["_id"][];
  subcategories?: ISubCategory["_id"][];
  tabNavCategory?: ITabNavCategory["_id"];

  // 🔹 Metadata
  tags?: string[];           // <--- Added for user-facing filters/search

  // 🔹 Sorting Metrics
  salesCount?: number;
  viewCount?: number;
  lastSoldAt?: Date;
  relevanceScore?: number;
  sponsoredRank?: number;
  vendor: IVendor["_id"]
}

const ProductSchema: Schema<IProduct> = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: {type: String},
    imageUrl: [{ type: String, required: true }],
    price: { type: Number, required: true },
    originalPrice: {type: Number},
    discount: {type: Number},
    sku: {type: String},
    rating: {type: Number},
    reviewCount: {type: Number},
    quantity: { type: Number, required: true },

    // 🔹 Promotions
    // dealType: {type: String},
    dealStartDate: Date,
    dealEndDate: Date,
    promo_flag: [{ type: String }],
    isFlashSales: { type: Boolean, default: false },

    // 🔹 Categorization
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    brand: { type: Schema.Types.ObjectId, ref: "Brand", required: false },
    section: [{ type: Schema.Types.ObjectId, ref: "Section" }],
    subcategories: [{ type: Schema.Types.ObjectId, ref: "SubCategory" }],
    tabNavCategory: { type: Schema.Types.ObjectId, ref: "TabNavCategory" },

    // 🔹 Metadata
    tags: [{ type: String }],

    // 🔹 Sorting-related fields
    salesCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
    lastSoldAt: Date,
    relevanceScore: { type: Number, default: 0 },
    sponsoredRank: { type: Number, default: 9999 },
    vendor: { type: Schema.Types.ObjectId, ref: "Vendor", required: true },
  },
  { timestamps: true }
);

export const Product = mongoose.model<IProduct>("products", ProductSchema);
