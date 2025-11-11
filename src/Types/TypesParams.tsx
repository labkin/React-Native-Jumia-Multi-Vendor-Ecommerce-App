import { SharedValue } from "react-native-reanimated";

export interface BannerSlide {
  id: string;
  image: string;
  backgroundColor:string;
  title?:string;
  price?: string;
  subtitle?:string
}


export interface sliderParams {
    _id: string;
    title?: string;
    imageUrl:string;
    description?:string;
    isActive?:boolean
}




export interface sliderItemParams {
    slideritems:sliderParams;
    index:number;
    scrollX:SharedValue<number>
}

export interface PaginationParams {
    pageItem:sliderParams[];
    pageIndex:number;
    scrollX:SharedValue<number>
}



// Types/TypesParams.ts
export interface ProductItem {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl: string[];
  thumbnailUrl: string[]
  price: number;
  originalPrice?: number;
  discount?: number;
  sku?: string;
  rating?: number;
  reviewCount?: number;
  inStock?: boolean;
  dealType?: string;
  dealStartDate?: string;
  dealEndDate?: string;
  category: string;
  section: string[];
  brand: string;
  subcategories: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  imageUrl?: string[];
  thumbnailUrl:string[]
  catType: "homeCategory" | "dealCategory" | "featuredCategory"; // 🔹 based on your backend catType
  parent?: string;
  createdAt: string;
  updatedAt: string;
}


export interface CategoryGridProps {
  data: CategoryItem[]; // Required - no default data
  layoutType?: 'horizontal' | 'grid';
  scrollEnabled?: boolean
  onCategoryPress?: ()=>void
  // onCategoryPress?: (item: CategoryItem) => void;
  numColumns?: number; // For flexible grid columns
  itemSpacing?: number;
}

export interface BannerSlide {
  _id: string;
  imageUrl: string;
  linkUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type SectionType =
  | "bannerSlider"
  | "dealCategory"
  | "homeCategory"
  | "featuredCategory"
  | "brandStore"
  | "flashSale"
  | "sponsored"
  | "product"
  | "staticBanner";

export type LayoutType = "grid" | "horizontal";

export interface HomeSectionType {
  _id: string;
  title: string;
  type: SectionType;
  referenceId?: string | null;
  order: number;
  isActive: boolean;
  layoutType?: LayoutType;
  headerBgColor?: string;
  seeAll?:boolean
  products?: ProductItem[];
  categories?: CategoryItem[];
  banners?: BannerSlide[];
  createdAt: string;
  updatedAt: string;
}
