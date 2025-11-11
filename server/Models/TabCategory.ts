import mongoose, { Document, Schema, Model } from "mongoose";

export interface ITabNavCategory extends Document {
  name: string;
  slug: string;
  parent?: mongoose.Types.ObjectId | null;
  level: number;
  imageUrl?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const TabNavCategorySchema = new Schema<ITabNavCategory>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "TabNavCategory", default: null },
    level: { type: Number, required: true },
    imageUrl: { type: [String], default: [] }
  },
  { timestamps: true }
);

export const TabNavCategory: Model<ITabNavCategory> = mongoose.model(
  "TabNavCategory",
  TabNavCategorySchema
);
