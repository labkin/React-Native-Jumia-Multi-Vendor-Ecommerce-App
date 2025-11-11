// ✅ src/redux/selectors/cart.selectors.ts — typed selectors
import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../Store";
import { VendorCart, CartItem, ID } from "../Types/CartTypes";
import { calcVendorSubtotal } from "../Utils/CartUtils";

export const selectCart = (state: RootState): VendorCart[] => state.cart.carts;

export const selectVendorCart = (vendorId: ID) =>
  createSelector(
    (state: RootState) =>
      state.cart.carts.find((c) => c.vendor._id === vendorId),
    (vendorCart): CartItem[] => vendorCart?.items ?? []
  );

export const selectCartItem = (vendorId: ID, itemId: ID) =>
  createSelector(
    (state: RootState) => state.cart.carts,
    (carts): CartItem | null =>
      carts
        .find((c) => c.vendor._id === vendorId)
        ?.items.find((i) => i._id === itemId) ?? null
  );

export const selectVendorSubtotal = (vendorId: ID) =>
  createSelector(
    (state: RootState) =>
      state.cart.carts.find((c) => c.vendor._id === vendorId)?.items ?? [],
    (items): number => calcVendorSubtotal(items)
  );

export const selectCartTotal = createSelector(
  (state: RootState) => state.cart.carts,
  (carts): number =>
    carts.reduce((sum, v) => sum + calcVendorSubtotal(v.items), 0)
);

export const selectTotalItemsCount = createSelector(
  (state: RootState) => state.cart.carts,
  (carts): number =>
    carts.reduce(
      (acc, v) => acc + v.items.reduce((s, it) => s + it.quantity, 0),
      0
    )
);
