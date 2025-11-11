// src/redux/slices/vendorOrderSlice.ts
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { OrderStatus, VendorOrder, VendorOrderState, VendorStats } from "../Types/VendorOrderType";
import { apiClient } from "../../apiCLient.ts/axios";
import { RootState } from "../Store";

// ============================================================
// Async Thunks
// ============================================================

// 🟢 Fetch all orders for a vendor
export const fetchVendorOrders = createAsyncThunk<
  VendorOrder[],
  { vendorId: string },
  { rejectValue: string }
>("vendorOrders/fetchAll", async ({ vendorId }, { rejectWithValue }) => {
  try {
    const { data } = await apiClient.get(`/vendor/orders/${vendorId}`);
    return data as VendorOrder[];
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch vendor orders");
  }
});

// 🟢 Update order status
export const updateVendorOrderStatus = createAsyncThunk<
  VendorOrder,
  { orderId: string; status: OrderStatus },
  { rejectValue: string }
>("vendorOrders/updateStatus", async ({ orderId, status }, { rejectWithValue }) => {
  try {
    const { data } = await apiClient.patch(`/vendor/orders/${orderId}/status`, { status });
    return data as VendorOrder;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to update order status");
  }
});

// 🟢 Fetch vendor dashboard stats
export const fetchVendorStats = createAsyncThunk<
  VendorStats,
  { vendorId: string },
  { rejectValue: string }
>("vendorOrders/fetchStats", async ({ vendorId }, { rejectWithValue }) => {
  try {
    const { data } = await apiClient.get(`/vendor/${vendorId}/stats`);
    return data as VendorStats;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch vendor stats");
  }
});

// ============================================================
// Slice
// ============================================================

const initialState: VendorOrderState = {
  orders: [],
  stats: null,
  loading: false,
  error: null,
};

export const vendorOrderSlice = createSlice({
  name: "vendorOrders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch orders
      .addCase(fetchVendorOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVendorOrders.fulfilled, (state, action: PayloadAction<VendorOrder[]>) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchVendorOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch vendor orders";
      })

      // Update status
      .addCase(updateVendorOrderStatus.fulfilled, (state, action: PayloadAction<VendorOrder>) => {
        const index = state.orders.findIndex((order) => order._id === action.payload._id);
        if (index !== -1) state.orders[index] = action.payload;
      })
      .addCase(updateVendorOrderStatus.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to update status";
      })

      // Fetch stats
      .addCase(fetchVendorStats.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVendorStats.fulfilled, (state, action: PayloadAction<VendorStats>) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchVendorStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch vendor stats";
      });
  },
});

export const selectVendorOrders = (state: RootState) => state.vendorOrders.orders;
export const selectVendorStats = (state: RootState) => state.vendorOrders.stats;
export const selectVendorLoading = (state: RootState) => state.vendorOrders.loading;
export const selectVendorError = (state: RootState) => state.vendorOrders.error;

export default vendorOrderSlice.reducer;
