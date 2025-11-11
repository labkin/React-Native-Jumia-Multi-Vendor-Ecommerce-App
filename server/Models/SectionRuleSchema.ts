// models/SectionRule.ts
import { Schema } from "mongoose";

/**
 * Embedded schema for Section.rule
 * This mirrors your TypesCheck/SectionRule.ts type (explicit, product-focused).
 */
export const SectionRuleSchema = new Schema(
  {
    minDiscount: { type: Number, default: undefined },
    maxDiscount: { type: Number, default: undefined },
    minStock: { type: Number, default: undefined },
    maxStock: { type: Number, default: undefined },
    category: { type: Schema.Types.ObjectId, ref: "Category" },
    section:{ type: Schema.Types.ObjectId, ref: "Category" },
    brand: { type: Schema.Types.ObjectId, ref: "Brand" },
    isFlashSales:{type: Boolean, default: undefined},
    promo_flag: [{ type: String, default: undefined }],
    tags: [{ type: String, default:undefined }],
    sort: [{
      type: String,
      enum: [
        "best_selling",
        "popularity",
        "trending",
        "price_low",
        "price_high",
        "flash_sale_priority",
        "new_arrivals",
        "clearance_priority",
        "relevance",
        "sponsored",
        "random",
      ],
    }],
    limit: { type: Number, default: 10 },
  },
  { _id: false } // embedded subdoc only
);
