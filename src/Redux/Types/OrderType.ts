// src/redux/types/orderTypes.ts

export interface OrderItem {
  _id: string;
  name: string;
  imageUrl: string[];
  quantity: number;
  price: number;
  vendorId: string;
}

export interface VendorOrder {
  vendorId: string;
  vendorName: string;
  items: OrderItem[];
  subtotal: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt?: string;
}

export interface Order {
  _id?: string;
  userId: string;
  orders: VendorOrder[];
  totalAmount: number;
  paymentStatus: "unpaid" | "paid" | "refunded";
  createdAt?: string;
}

export interface OrderState {
  orders: Order[];
  loading: boolean;
  error: string | null;
}
