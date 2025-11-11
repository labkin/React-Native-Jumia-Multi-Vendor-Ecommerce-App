import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Vendor {
  _id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  rating?: number;
  ratingCount?: number;
  active: boolean;
  totalSales?: number;
}

export interface VendorState {
  vendors: Vendor[];
  loading: boolean;
}

const initialState: VendorState = {
  vendors: [],
  loading: false,
};

export const vendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {
    setVendors: (state, action: PayloadAction<Vendor[]>) => {
      state.vendors = action.payload;
    },
    addVendor: (state, action: PayloadAction<Vendor>) => {
      state.vendors.push(action.payload);
    },
    updateVendor: (state, action: PayloadAction<Vendor>) => {
      const index = state.vendors.findIndex((v) => v._id === action.payload._id);
      if (index !== -1) state.vendors[index] = action.payload;
    },
    removeVendor: (state, action: PayloadAction<string>) => {
      state.vendors = state.vendors.filter((v) => v._id !== action.payload);
    },
    setVendorLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setVendors, addVendor, updateVendor, removeVendor, setVendorLoading } =
  vendorSlice.actions;

export default vendorSlice.reducer;
