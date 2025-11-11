// src/redux/slices/orderSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Order, OrderState, VendorOrder } from "../Types/OrderType";
import { VendorCart } from "./CartSlice";
import { apiClient } from "../../apiCLient.ts/axios";
import { RootState } from "../Store";

// ============================================================
// Async Thunks
// ============================================================

// 🟢 Create new order from cart (auto-split by vendor)
export const createOrder = createAsyncThunk<
  Order, // Response type
  { userId: string; carts: VendorCart[] },
  { rejectValue: string }
>("orders/createOrder", async ({ userId, carts }, { rejectWithValue }) => {
  try {
    // Split vendor carts into sub-orders
    const vendorOrders: VendorOrder[] = carts.map((vendorCart) => {
      const subtotal = vendorCart.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      return {
        vendorId: vendorCart.vendor._id,
        vendorName: vendorCart.vendor.shopName,
        items: vendorCart.items,
        subtotal,
        status: "pending",
      };
    });

    const totalAmount = vendorOrders.reduce((sum, order) => sum + order.subtotal, 0);

    const payload: Omit<Order, "_id"> = {
      userId,
      orders: vendorOrders,
      totalAmount,
      paymentStatus: "unpaid",
    };

    const { data } = await apiClient.post("/orders/create", payload);
    return data as Order;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to create order");
  }
});

// 🟢 Fetch all orders for a specific user
export const fetchUserOrders = createAsyncThunk<Order[], { userId: string }, { rejectValue: string }>(
  "orders/fetchUserOrders",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get(`/orders/user/${userId}`);
      return data as Order[];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch user orders");
    }
  }
);

// 🟢 Fetch vendor-specific orders (for seller dashboard)
export const fetchVendorOrders = createAsyncThunk<Order[], { vendorId: string }, { rejectValue: string }>(
  "orders/fetchVendorOrders",
  async ({ vendorId }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get(`/orders/vendor/${vendorId}`);
      return data as Order[];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch vendor orders");
    }
  }
);

// ============================================================
// Slice
// ============================================================

const initialState: OrderState = {
  orders: [],
  loading: false,
  error: null,
};

export const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action: PayloadAction<Order>) => {
        state.loading = false;
        state.orders.unshift(action.payload); // Add newest order to top
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Order creation failed";
      })

      .addCase(fetchUserOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch user orders";
      })

      .addCase(fetchVendorOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVendorOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchVendorOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch vendor orders";
      });
  },
});

export const selectOrders = (state: RootState) => state.orders.orders;
export const selectOrderLoading = (state: RootState) => state.orders.loading;
export const selectOrderError = (state: RootState) => state.orders.error;

export default orderSlice.reducer;
