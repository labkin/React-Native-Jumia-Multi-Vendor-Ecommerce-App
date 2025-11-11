// src/redux/types/vendorOrderTypes.ts

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface VendorOrderItem {
  _id: string;
  productId: string;
  name: string;
  imageUrl: string[];
  quantity: number;
  price: number;
  subtotal: number;
}

export interface VendorOrder {
  _id: string;
  userId: string;
  vendorId: string;
  vendorName: string;
  items: VendorOrderItem[];
  status: OrderStatus;
  subtotal: number;
  createdAt: string;
  updatedAt?: string;
}

export interface VendorStats {
  totalOrders: number;
  pendingOrders: number;
  revenue: number;
  topProducts: { name: string; totalSales: number }[];
}

export interface VendorOrderState {
  orders: VendorOrder[];
  stats: VendorStats | null;
  loading: boolean;
  error: string | null;
}
