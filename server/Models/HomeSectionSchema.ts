// models/HomeSection.ts
import mongoose, { Schema, Document } from "mongoose";
import { SectionRuleSchema } from "./SectionRuleSchema";
import { SectionRule } from "../TypesCheck/SectionRule";

export type SectionType =
  | "bannerSlider"
  | "dealCategory"
  | "homeCategory"
  | "featuredCategory"
  | "brandStore"
  | "flashSale"
  // | "sponsored"
  | "product"
  | "staticBanner";

export type LayoutType = "grid" | "horizontal";

export interface IHomeSection extends Document {
  title: string;
  type: SectionType;
  referenceId?: mongoose.Types.ObjectId | null;
  order: number;
  isActive: boolean;
  seeAll?:boolean
  layoutType?: LayoutType;
  headerBgColor?: string;
  rule?: SectionRule | null;
}

const HomeSectionSchema: Schema<IHomeSection> = new Schema(
  {
    title: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: [
        "bannerSlider",
        "dealCategory",
        "homeCategory",
        "featuredCategory",
        "brandStore",
        "flashSale",
        "product",
        // "sponsored",
        // "productCarousel",
        "staticBanner",
      ],
      required: true,
    },
    referenceId: {
      // dynamic reference (optional) — you already had refPath; keep simple here
      type: Schema.Types.ObjectId,
      default: null,
    },
    order: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
    seeAll: { type: Boolean, default: false },
    layoutType: { type: String, enum: ["grid", "horizontal"], default: "horizontal" },
    headerBgColor: { type: String, default: "#fff" },
    rule: { type: SectionRuleSchema, default: null },
  },
  { timestamps: true }
);

export const HomeSection = mongoose.model<IHomeSection>("HomeSection", HomeSectionSchema);
