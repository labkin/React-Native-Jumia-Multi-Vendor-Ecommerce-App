// ✅ src/services/orderService.ts — explicit types, n
import { apiClient } from "../apiCLient.ts/axios";
import { CartState } from "../Redux/Types/CartTypes";
// import { CartState } from "../Types/CartTypes";

export interface CheckoutVendorItem {
  productId: string;
  sku?: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  attributes?: Record<string, string | number>;
}

export interface CheckoutVendorGroup {
  vendorId: string;
  vendorName: string;
  items: CheckoutVendorItem[];
  subtotal: number;
}

export interface CheckoutPayload {
  userId: string;
  paymentMethod: string;
  vendors: CheckoutVendorGroup[];
  total: number;
}

export const buildCheckoutPayloadFromCart = (
  userId: string,
  cartState: CartState,
  paymentMethod: string
): CheckoutPayload => {
  const vendorGroups: CheckoutVendorGroup[] = cartState.carts.map((v) => ({
    vendorId: v.vendor._id,
    vendorName: v.vendor.name,
    items: v.items.map((it) => ({
      productId: it._id,
      sku: it.sku,
      unitPrice: it.price,
      quantity: it.quantity,
      lineTotal: it.cartItemPrice,
      attributes: it.attributes,
    })),
    subtotal: v.items.reduce((sum, it) => sum + it.cartItemPrice, 0),
  }));

  const total = vendorGroups.reduce((sum, g) => sum + g.subtotal, 0);

  return {
    userId,
    paymentMethod,
    vendors: vendorGroups,
    total,
  };
};

export const checkout = async (payload: CheckoutPayload): Promise<unknown> => {
  const { data } = await apiClient.post("/orders/checkout", payload);
  return data;
};
