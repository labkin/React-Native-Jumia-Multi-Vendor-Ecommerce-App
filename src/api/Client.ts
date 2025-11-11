// src/api/client.ts

// src/api/client.ts
import axios from 'axios';
import { Category } from '../types';

// const API_BASE_URL = 'http://172.20.10.3:8082/api'; // <-- change to your backend
// export const adminKeyHeader = { 'x-admin-key': 'supersecret' }; // optional for admin-only endpoints
// const response = await axios.get(`http://172.20.10.3:8082/food/restMenusMenuItems/${restaurantId}`);

const API_BASE_URL = 'http://172.20.10.2:8082';
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export const fetchCategories = async (): Promise<Category[]> => {
  const res = await api.get<Category[]>('/categories?populate=deep');
  return res.data;
};

export const fetchCategoryBySlug = async (slug: string): Promise<Category | null> => {
  const res = await api.get<Category>('/categories/${slug}?populate=deep');
  
  return res.data ?? null;
};


