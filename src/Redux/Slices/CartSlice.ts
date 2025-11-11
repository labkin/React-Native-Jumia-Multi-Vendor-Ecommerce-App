// src/redux/slices/cartSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { apiClient } from "../../apiCLient.ts/axios";
import { RootState } from "../Store";

export interface CartItem {
  _id: string;
  name: string;
  price: number;
  imageUrl: string[];
  quantity: number;
  cartItemPrice: number;
  vendorId: string;
}

export interface Vendor {
  _id: string;
  name: string;
  shopName: string;
  logo?: string;
}

export interface VendorCart {
  vendor: Vendor;
  items: CartItem[];
}

export interface CartState {
  carts: VendorCart[];
  loading: boolean;
  error: string | null;
}

const initialState: CartState = {
  carts: [],
  loading: false,
  error: null,
};

// 🔹 1. Fetch cart (on login / refresh)
export const fetchCart = createAsyncThunk<VendorCart[]>(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/cart");
      return response.data as VendorCart[];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch cart");
    }
  }
);

// 🔹 2. Add item to cart
export const addItemToCartAsync = createAsyncThunk<
  { vendor: Vendor; item: CartItem },
  { vendor: Vendor; item: CartItem },
  { rejectValue: string }
>("cart/addItemToCart", async ({ vendor, item }, { rejectWithValue }) => {
  try {
    await apiClient.post("/cart/add", { vendorId: vendor._id, productId: item._id, quantity: 1 });
    return { vendor, item };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to add item");
  }
});

// 🔹 3. Remove/decrement item from cart
export const removeItemFromCartAsync = createAsyncThunk<
  { vendorId: string; itemId: string },
  { vendorId: string; itemId: string },
  { rejectValue: string }
>("cart/removeItem", async ({ vendorId, itemId }, { rejectWithValue }) => {
  try {
    await apiClient.post("/cart/remove", { vendorId, productId: itemId });
    return { vendorId, itemId };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to remove item");
  }
});

// 🔹 4. Sync local cart to backend
export const syncCartToServer = createAsyncThunk<
  void,
  { carts: VendorCart[] },
  { rejectValue: string }
>("cart/syncCartToServer", async ({ carts }, { rejectWithValue }) => {
  try {
    await apiClient.post("/cart/sync", { carts });
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to sync cart");
  }
});

// ============================================================
// Slice Reducers
// ============================================================

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart: (state) => {
      state.carts = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.carts = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Add item
      .addCase(addItemToCartAsync.fulfilled, (state, action) => {
        const { vendor, item } = action.payload;
        const vendorCart = state.carts.find((v) => v.vendor._id === vendor._id);

        if (vendorCart) {
          const existingItem = vendorCart.items.find((i) => i._id === item._id);
          if (existingItem) {
            existingItem.quantity += 1;
            existingItem.cartItemPrice += item.price;
          } else {
            vendorCart.items.push({ ...item, quantity: 1, cartItemPrice: item.price });
          }
        } else {
          state.carts.push({
            vendor,
            items: [{ ...item, quantity: 1, cartItemPrice: item.price }],
          });
        }
      })

      // Remove / Decrement
      .addCase(removeItemFromCartAsync.fulfilled, (state, action) => {
        const { vendorId, itemId } = action.payload;
        const vendorCart = state.carts.find((cart) => cart.vendor._id === vendorId);
        if (!vendorCart) return;

        const item = vendorCart.items.find((i) => i._id === itemId);
        if (!item) return;

        if (item.quantity > 1) {
          item.quantity -= 1;
          item.cartItemPrice -= item.price;
        } else {
          vendorCart.items = vendorCart.items.filter((i) => i._id !== itemId);
        }

        // Remove vendor section if empty
        if (vendorCart.items.length === 0) {
          state.carts = state.carts.filter((c) => c.vendor._id !== vendorId);
        }
      });
  },
});

export const { clearCart } = cartSlice.actions;
export const selectCart = (state: RootState) => state.cart.carts;
export const selectCartLoading = (state: RootState) => state.cart.loading;
export default cartSlice.reducer;
