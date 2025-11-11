import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Category } from "../Types/CategorySectionTypes";
import { API_BASE_URL } from "../../Config/Index";



export function useCategoryData(id?: string) {
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

//   console.log("response received", category?.sections.map(se=>se.items))

  const categoryRoute = `categories/${id}`;

  const fetchCategoryData = useCallback(async () => {
    if (!id) return; // don’t run if no id

    setLoading(true);
    setError(null);

    try {
      // 🔹 hit both endpoints in parallel
      const [categoryRes] = await Promise.all([
        // axios.get(`${API_BASE_URL}/categories/${id}`),
        axios.get(API_BASE_URL+categoryRoute),
        /*axios.get(`${API_BASE_URL}/categories/${id}/products`, {
          params: { page: 1 },
        }),*/
      ]);

      if (categoryRes?.data) {
        setCategory(categoryRes.data);
      }
      /*if (productsRes?.data?.result) {
        setProducts(productsRes.data.result);
      }*/
    } catch (err: any) {
      console.error("Failed to fetch category data", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  return { category, products, loading, error, refetch: fetchCategoryData };
}
