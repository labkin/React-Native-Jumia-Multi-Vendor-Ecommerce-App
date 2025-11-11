import { apiClient, ApiResponse } from "../apiCLient.ts/axios";
import { Vendor } from "../Redux/Slices/VendorSlice";

export const vendorService = {
  getAllVendors: async (): Promise<ApiResponse<Vendor[]>> => {
    const { data } = await apiClient.get("/vendors");
    return data;
  },

  getVendorById: async (vendorId: string): Promise<ApiResponse<Vendor>> => {
    const { data } = await apiClient.get(`/vendors/${vendorId}`);
    return data;
  },

  updateVendor: async (vendorId: string, payload: Partial<Vendor>): Promise<ApiResponse<Vendor>> => {
    const { data } = await apiClient.put(`/vendors/${vendorId}`, payload);
    return data;
  },
};
