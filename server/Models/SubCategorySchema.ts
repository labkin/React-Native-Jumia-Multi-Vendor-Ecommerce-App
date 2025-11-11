import mongoose, { Schema, Document } from "mongoose";
import { ICategory } from "./CategorySchema";
import { ICategorySection } from "./CategorySectionSchema";

export interface ISubCategory extends Document {
  name: string;
  slug: string;
  imageUrl?: string[];
  isActive?: boolean;
  category: ICategory["_id"];
  section: ICategorySection["_id"];

}

const SubCategorySchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    imageUrl: [String],
    isActive: { type: Boolean, default: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    section: { type: Schema.Types.ObjectId, ref: "Section", required: true },

  },
  { timestamps: true }
);

export const SubCategory = mongoose.model<ISubCategory>(
  "SubCategory",
  SubCategorySchema
);
