// ✅ src/redux/slices/cartSlice.ts — strongly typed Redux slice
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, CartState, ID, VendorCart, VendorParams } from "../Types/CartTypes";
import { calcLinePrice, recalcCartItemPrice } from "../Utils/CartUtils";


interface AddItemPayload {
  vendor: VendorParams;
  item: Omit<CartItem, "cartItemPrice" | "vendorId">;
}

interface RemoveItemPayload {
  vendorId: ID;
  itemId: ID;
}

interface SetItemQuantityPayload {
  vendorId: ID;
  itemId: ID;
  quantity: number;
}

const initialState: CartState = {
  carts: [],
  lastUpdated: Date.now(),
};

const findVendorIndex = (state: CartState, vendorId: ID): number =>
  state.carts.findIndex((v) => v.vendor._id === vendorId);

const findItemIndex = (vendor: VendorCart, itemId: ID): number =>
  vendor.items.findIndex((i) => i._id === itemId);

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemToCart: (state, action: PayloadAction<AddItemPayload>): void => {
      const { vendor, item } = action.payload;
      const vendorIdx = findVendorIndex(state, vendor._id);

      const newItem: CartItem = {
        ...item,
        quantity: item.quantity ?? 1,
        vendorId: vendor._id,
        cartItemPrice: calcLinePrice({
          ...item,
          vendorId: vendor._id,
          cartItemPrice: 0,
        }),
      };

      if (vendorIdx !== -1) {
        const vendorCart = state.carts[vendorIdx];
        const itemIdx = findItemIndex(vendorCart, newItem._id);

        if (itemIdx !== -1) {
          const existing = vendorCart.items[itemIdx];
          existing.quantity += newItem.quantity;
          existing.cartItemPrice = calcLinePrice(existing);
        } else {
          vendorCart.items.push(newItem);
        }
      } else {
        const newVendorCart: VendorCart = {
          vendor,
          items: [newItem],
        };
        state.carts.push(newVendorCart);
      }

      state.lastUpdated = Date.now();
    },

    removeFromCart: (state, action: PayloadAction<RemoveItemPayload>): void => {
      const { vendorId, itemId } = action.payload;
      const vendorIdx = findVendorIndex(state, vendorId);
      if (vendorIdx === -1) return;

      const vendorCart = state.carts[vendorIdx];
      const itemIdx = findItemIndex(vendorCart, itemId);
      if (itemIdx === -1) return;

      const item = vendorCart.items[itemIdx];
      if (item.quantity > 1) {
        item.quantity -= 1;
        item.cartItemPrice = calcLinePrice(item);
      } else {
        vendorCart.items.splice(itemIdx, 1);
      }

      if (vendorCart.items.length === 0) {
        state.carts.splice(vendorIdx, 1);
      }

      state.lastUpdated = Date.now();
    },

    setItemQuantity: (state, action: PayloadAction<SetItemQuantityPayload>): void => {
      const { vendorId, itemId, quantity } = action.payload;
      const vendorIdx = findVendorIndex(state, vendorId);
      if (vendorIdx === -1) return;

      const vendorCart = state.carts[vendorIdx];
      const itemIdx = findItemIndex(vendorCart, itemId);
      if (itemIdx === -1) return;

      if (quantity <= 0) {
        vendorCart.items.splice(itemIdx, 1);
      } else {
        vendorCart.items[itemIdx] = recalcCartItemPrice({
          ...vendorCart.items[itemIdx],
          quantity,
        });
      }

      if (vendorCart.items.length === 0) {
        state.carts.splice(vendorIdx, 1);
      }

      state.lastUpdated = Date.now();
    },

    emptyCart: (state): void => {
      state.carts = [];
      state.lastUpdated = Date.now();
    },

    emptyVendorCart: (state, action: PayloadAction<{ vendorId: ID }>): void => {
      const { vendorId } = action.payload;
      state.carts = state.carts.filter((c) => c.vendor._id !== vendorId);
      state.lastUpdated = Date.now();
    },
  },
});

export const {
  addItemToCart,
  removeFromCart,
  setItemQuantity,
  emptyCart,
  emptyVendorCart,
} = cartSlice.actions;

export default cartSlice.reducer;
