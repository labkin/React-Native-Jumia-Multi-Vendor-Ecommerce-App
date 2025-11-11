// File: src/Types/CategorySectionTypes.ts

// Base types
export interface Brand {
  _id: string;
  name: string;
  imageUrl: string[];
  category?: string;
  description?: string;
  isActive?: boolean;
}

export interface SubCategory {
  _id: string;
  name: string;
  imageUrl?: string[];
  category?: string;
  productCount?: number;
  description?: string;
  isActive?: boolean;
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  imageUrl?: string[];
  category?: string;
  brand?: string;
  stock?: number;
  description?: string;
  tags?: string[];
  promo_flag?: string[];
  isFeatured?: boolean;
}

// Union type for all possible items
export type CategoryItem = Brand | SubCategory | Product;

// Section type
export type sectionType = "brands" | "subcategories" | "products"

export interface TypedCategorySection {
  _id: string;
  category: string;
  title: sectionType
  // type: "brands" | "subcategories" | "products";
  type:sectionType
  layoutStyle?: "grid" | "horizontal" | "vertical" | "carousel";
  alignment?: "left" | "center" | "right";
  titleColor?: string;
  showSeeAll?: boolean;
  order?: number;
  isActive?: boolean;
  template?: string;
  ruleOverride?: Record<string, unknown>;
  itemsPerRow?: number;
  items?: CategoryItem[];
}

export interface CategorySectionProps {
  section: TypedCategorySection;
  onItemPress?: (item: CategoryItem) => void;
  onSeeAllPress?: (section: TypedCategorySection) => void;
}

// ✅ FIXED TYPE GUARDS - Check for properties that uniquely identify each type
export function isProduct(item: CategoryItem): item is Product {
  // Products have 'price' field, others don't
  const hasPrice = 'price' in item && typeof (item as Product).price === 'number';
  
  if (hasPrice) {
    console.log(`   ✅ Identified as Product: ${item._id}`);
  }
  
  return hasPrice;
}

export function isSubCategory(item: CategoryItem): item is SubCategory {
  // SubCategories have 'productCount' or are in subcategories section
  // They DON'T have 'price' (unlike products)
  const hasProductCount = 'productCount' in item;
  const noPrice = !('price' in item);
  const noDescription = !('description' in item) || (item as SubCategory).description === undefined;
  
  const isSubCat = hasProductCount || (noPrice && 'name' in item && 'imageUrl' in item);
  
  if (isSubCat) {
    console.log(`   ✅ Identified as SubCategory: ${item._id}`);
  }
  
  return isSubCat;
}

export function isBrand(item: CategoryItem): item is Brand {
  // Brands have specific structure
  // They have name and imageUrl but no price (unlike products)
  // They might have 'description' but not 'productCount' (unlike subcategories)
  const hasName = 'name' in item;
  const hasImageUrl = 'imageUrl' in item;
  const noPrice = !('price' in item);
  const noProductCount = !('productCount' in item);
  
  const isBrandItem = hasName && hasImageUrl && noPrice && noProductCount;
  
  if (isBrandItem) {
    console.log(`   ✅ Identified as Brand: ${item._id}`);
  }
  
  return isBrandItem;
}