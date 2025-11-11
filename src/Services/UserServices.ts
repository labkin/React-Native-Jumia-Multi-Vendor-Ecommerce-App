import { apiClient, ApiResponse } from "../apiCLient.ts/axios";
import { UserProfile } from "../Redux/Slices/UserSlice";

export const userService = {
  login: async (email: string, password: string): Promise<ApiResponse<{ user: UserProfile; token: string }>> => {
    const { data } = await apiClient.post("/auth/login", { email, password });
    return data;
  },

  register: async (userData: Partial<UserProfile> & { password: string }): Promise<ApiResponse<UserProfile>> => {
    const { data } = await apiClient.post("/auth/register", userData);
    return data;
  },

  getProfile: async (): Promise<ApiResponse<UserProfile>> => {
    const { data } = await apiClient.get("/users/profile");
    return data;
  },
};
