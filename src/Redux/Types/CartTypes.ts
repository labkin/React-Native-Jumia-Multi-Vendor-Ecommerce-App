// ✅ src/redux/types/cart.types.ts — explicit types, no any
export type ID = string;

export interface VendorParams {
  _id: ID;
  name: string;
  description?: string;
  imageUrl?: string;
  rating?: number;
  ratingCount?: number;
  metadata?: Record<string, string | number | boolean | null>;
}

export interface ProductAttributes {
  [key: string]: string | number;
}

export interface CartItem {
  _id: ID;                   // Product ID
  sku?: string;
  name: string;
  imageUrl?: string;
  description?: string;
  price: number;
  quantity: number;
  cartItemPrice: number;     // Computed total
  vendorId: ID;              // Vendor/seller reference
  attributes?: ProductAttributes;
}

export interface VendorCart {
  vendor: VendorParams;
  items: CartItem[];
}

export interface CartState {
  carts: VendorCart[];
  lastUpdated: number;
}
