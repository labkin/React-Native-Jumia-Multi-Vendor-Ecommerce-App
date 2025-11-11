import mongoose, { Document, Schema } from "mongoose";
import { SectionRule } from "../TypesCheck/SectionRule";
import { SectionRuleSchema } from "./SectionRuleSchema";

export interface ISectionTemplate extends Document {
  name: string;
  type:"brands" | "subcategories" | "products"
  // type: "brands" | "subcategories" | "product_carousel" | "product_grid" | "deals";
  rule?: SectionRule;
}

const SectionTemplateSchema = new Schema<ISectionTemplate>(
  {
    name: { type: String, required: true },
    type: {
      type: String,
      // enum: ["brands", "subcategories", "product_carousel", "product_grid", "deals"],
      enum:["brands", "subcategories", "products"],
      required: true,
    },
    rule: { type: SectionRuleSchema },
  },
  { timestamps: true }
);

export const SectionTemplate = mongoose.model<ISectionTemplate>(
  "SectionTemplate",
  SectionTemplateSchema
);
