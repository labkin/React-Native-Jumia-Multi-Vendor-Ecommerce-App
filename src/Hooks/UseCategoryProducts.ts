import axios from "axios";
import { ProductItem } from "../Types/TypesParams";
import { Product } from "../Types/CategorySectionTypes";
import { API_BASE_URL } from "../../Config/Index";

export interface PaginatedProductResponse {
//   products: ProductItem[];
products:Product[]
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/**
 * Fetch products by category with pagination
 */
export const fetchCategoryProducts = async (
  categoryId: string,
  page = 1,
  limit = 10
): Promise<PaginatedProductResponse> => {
  try {
    /*const response = await axios.get(`${API_BASE_URL}categorySections/${categoryId}/products`, {
      params: { page, limit },
    });*/
    const response = await axios.get(`${API_BASE_URL}categorySections/${categoryId}`);

    return response.data as PaginatedProductResponse;
  } catch (error) {
    console.error("Error fetching category products:", error);
    throw error;
  }
};
