import mongoose, { Schema, Document } from "mongoose";

export interface IVendor extends Document {
  name: string;
  slug:string;
  email?: string;
  phone?: string;
  imageUrl: string[]; 
  address?: string;
  isVerified: boolean;
}

const VendorSchema: Schema<IVendor> = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    imageUrl: [{ type: String, required: true }],
    address: String,
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Vendor = mongoose.model<IVendor>("Vendor", VendorSchema);