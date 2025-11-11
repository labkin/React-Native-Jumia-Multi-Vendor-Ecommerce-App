// models/CategorySection.ts
import mongoose, { Schema, Document } from "mongoose";

export interface ICategorySection extends Document {
  category: mongoose.Types.ObjectId;
  title: string;
  type?: "products" | "brands" | "subcategories";
  layoutStyle?: "grid" | "horizontal" | "vertical" | "carousel";
  titleColor?: string;
  alignment?: "left" | "center" | "right";
  showSeeAll?: boolean;
  itemsPerRow?: number;
  template?: mongoose.Types.ObjectId;
  ruleOverride?: Record<string, any>;
  isActive?: boolean;
  order?: number;
}

const CategorySectionSchema = new Schema<ICategorySection>(
  {
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    title: { type: String, required: true },
    type: {
      type: String,
      enum: ["products", "brands", "subcategories"],
      required: true,
    },
    layoutStyle: { type: String, enum: ["grid", "horizontal", "vertical", "carousel"], default: "grid" },
    titleColor: { type: String },
    alignment: { type: String, enum: ["left", "center", "right"], default: "left" },
    showSeeAll: { type: Boolean, default: false },
    itemsPerRow: { type: Number, default: 4 },
    template: { type: Schema.Types.ObjectId, ref: "SectionTemplate" },
    ruleOverride: { type: Schema.Types.Mixed },
    isActive: { type: Boolean, default: true },
    order: { type: Number },
  },
  { timestamps: true }
);

export const CategorySection = mongoose.model<ICategorySection>(
  "CategorySection",
  CategorySectionSchema
);
