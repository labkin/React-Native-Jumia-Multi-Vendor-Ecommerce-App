// ✅ src/redux/utils/cart.utils.ts — pure, typed helpers

import { CartItem, VendorCart } from "../Types/CartTypes";

export const calcLinePrice = (item: CartItem): number =>
  Number(item.price) * Number(item.quantity);

export const recalcCartItemPrice = (item: CartItem): CartItem => ({
  ...item,
  cartItemPrice: calcLinePrice(item),
});

export const calcVendorSubtotal = (items: CartItem[]): number =>
  items.reduce((sum, it) => sum + calcLinePrice(it), 0);

export const calcCartTotal = (vendorCarts: VendorCart[]): number =>
  vendorCarts.reduce((sum, v) => sum + calcVendorSubtotal(v.items), 0);
