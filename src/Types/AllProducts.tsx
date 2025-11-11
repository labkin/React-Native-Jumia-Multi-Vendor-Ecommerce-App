// types/index.ts

export interface Product {
  id: string | number;
  name: string;
  description?: string;
  image: string;
  images?: string[]; // Array of additional product images
  price: number;
  originalPrice?: number; // For showing strikethrough price
  discount?: number; // Percentage discount (0-100)
  currency?: string; // Default to NGN/₦
  
  // Rating and Reviews
  rating?: number; // Average rating (0-5)
  totalReviews?: number; // Total number of reviews
  
  // Store Information
  storeType?: 'official' | 'express' | 'regular';
  storeName?: string;
  storeId?: string;
  
  // Product Status
  isWishlisted?: boolean;
  inStock?: boolean;
  stockQuantity?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  
  // Shipping
  hasExpressShipping?: boolean;
  shippingCost?: number;
  freeShipping?: boolean;
  deliveryTime?: string; // e.g., "1-3 days"
  
  // Category
  categoryId?: string;
  categoryName?: string;
  subcategoryId?: string;
  subcategoryName?: string;
  
  // Product Specifications
  brand?: string;
  model?: string;
  color?: string;
  size?: string;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  
  // Additional Properties
  tags?: string[];
  specifications?: ProductSpecification[];
  variants?: ProductVariant[];
  
  // Timestamps
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface ProductSpecification {
  name: string;
  value: string;
  unit?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  price?: number;
  image?: string;
  inStock?: boolean;
  stockQuantity?: number;
}

export interface Store {
  id: string;
  name: string;
  type: 'official' | 'express' | 'regular';
  rating?: number;
  totalReviews?: number;
  isVerified?: boolean;
  logo?: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  image?: string;
  icon?: string;
  parentId?: string;
  subcategories?: Category[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants?: Record<string, string>; // e.g., { color: 'black', size: 'large' }
}

export interface WishlistItem {
  product: Product;
  addedAt: string | Date;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  comment: string;
  images?: string[];
  isVerifiedPurchase?: boolean;
  helpfulCount?: number;
  createdAt: string | Date;
}

// API Response Types
export interface ProductsResponse {
  products: Product[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface ProductFilters {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string[];
  rating?: number;
  inStock?: boolean;
  hasDiscount?: boolean;
  storeType?: ('official' | 'express' | 'regular')[];
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'newest' | 'popular';
  searchQuery?: string;
}