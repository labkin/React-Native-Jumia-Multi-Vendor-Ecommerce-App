// File: src/Screens/CategoryScreen.tsx

import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  SectionList,
  ActivityIndicator,
  StyleSheet,
  Text,
  StatusBar,
  Platform,
  SectionListData,
  SectionListRenderItem,
} from "react-native";
import axios from "axios";
import {
  CategoryItem,
  isBrand,
  isProduct,
  isSubCategory,
  Product,
  TypedCategorySection,
} from "../Types/CategorySectionTypes";
import { CategorySection } from "../Components/CategorySection";
import { RootStackScreenProps } from "../Navigation/RootNavigator";
import { API_BASE_URL } from "../../Config/Index";
import { CategoryHeader } from "../Components/Card/CategoryHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { StickyFilterHeader } from "../Components/Card/StickyFilterHeader";
import { ProductCardItem } from "../Components/Card/PaginatedCardItem";
import { filterTab } from "../Data/Data";

// --- Types for local state ---
interface CategoryData {
  sections: TypedCategorySection[];
  products: Product[];
}

interface PaginatedCategoryResponse {
  sections: TypedCategorySection[];
  products: Product[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Section list data types
type CategorySectionData = {
  title: "CategorySections";
  data: [Record<string, never>];
};

type ProductSectionData = {
  title: "ProductsSection";
  data: Product[];
};

type SectionListDataType = CategorySectionData | ProductSectionData;

const CategoryScreen = ({
  navigation,
  route,
}: RootStackScreenProps<"categoryRoute">) => {
  const { _id, name } = route.params.item;

  const [categoryData, setCategoryData] = useState<CategoryData>({
    sections: [],
    products: [],
  });
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<string>("express");

  // ✅ Fetch sections + products
  const fetchCategoryData = useCallback(
    async (pageNum: number = 1): Promise<void> => {
      try {
        if (pageNum > 1) setLoadingMore(true);
        else setLoading(true);

        console.log(`\n📡 Fetching category data for: ${_id}, page: ${pageNum}`);

        const response = await axios.get<PaginatedCategoryResponse>(
          `${API_BASE_URL}categorySections/${_id}`,
          {
            params: { page: pageNum, limit: 6 },
          }
        );

        const newSections = response.data.sections || [];
        const newProducts = response.data.products || [];

        console.log(`✅ API Response received:`);
        console.log(`   Total sections: ${newSections.length}`);
        console.log(`   Total products (bottom grid): ${newProducts.length}`);

        newSections.forEach((section, index) => {
          console.log(
            `   Section ${index + 1}: "${section.title}" - ${
              section.items?.length || 0
            } items`
          );
          if (section.items && section.items.length > 0) {
            console.log(`      First item ID:`, section.items[0]._id);
          }
        });

        setCategoryData((prev: CategoryData) => ({
          sections: pageNum === 1 ? newSections : prev.sections,
          products:
            pageNum === 1 ? newProducts : [...prev.products, ...newProducts],
        }));

        setHasMore(response.data.hasMore);
        setPage(response.data.page);
      } catch (error) {
        console.error("❌ Failed to fetch category data:", error);
        if (axios.isAxiosError(error)) {
          console.error(
            "   Error details:",
            error.response?.data || error.message
          );
        }
      } finally {
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    [_id]
  );

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  // Debug: Log when categoryData changes
  useEffect(() => {
    if (categoryData.sections.length > 0) {
      console.log("\n📊 CategoryData updated:");
      console.log(`   Sections in state: ${categoryData.sections.length}`);
      categoryData.sections.forEach((section, index) => {
        console.log(
          `   ${index + 1}. "${section.title}": ${section.items?.length || 0} items`
        );
      });
    }
  }, [categoryData]);

  // 🔄 Refresh handler
  const onRefresh = async (): Promise<void> => {
    setRefreshing(true);
    await fetchCategoryData(1);
  };

  // 📦 Load more handler
  const handleLoadMore = (): void => {
    if (!loadingMore && hasMore) {
      fetchCategoryData(page + 1);
    }
  };

  // 🧭 Item press handlers
  const onItemPress = (item: CategoryItem): void => {
    if (isProduct(item)) {
      console.log("Product pressed:", item._id);
      // navigation.navigate("ProductDetail", { productId: item._id });
    } else if (isBrand(item)) {
      console.log("Brand pressed:", item._id);
      // navigation.navigate("BrandStore", { brandId: item._id });
    } else if (isSubCategory(item)) {
      console.log("SubCategory pressed:", item._id);
      // navigation.push("categoryRoute", { item });
    }
  };

  const onSeeAllPress = (section: TypedCategorySection): void => {
    console.log("See all pressed for:", section.title);
    // navigation.navigate("SectionListing", { sectionId: section._id });
  };

  const handleProductPress = (product: Product): void => {
    console.log("Product pressed:", product._id);
    // navigation.navigate("ProductDetail", { productId: product._id });
  };

  const handleAddToCart = (product: Product): void => {
    console.log("Add to cart:", product._id);
  };

  const handleFavoritePress = (product: Product): void => {
    console.log("Favorite toggled:", product._id);
  };

  const handleFilterPress = (filterId: string): void => {
    console.log("Filter changed:", filterId);
    setActiveFilter(filterId);
    // Implement filter logic here - you might want to refetch with filter params
  };

  // 🕓 Loading state
  if (loading && categoryData.sections.length === 0) {
    return (
      <SafeAreaView
        style={{
          paddingTop: Platform.OS === "android" ? 40 : 0,
          flex: 1,
          backgroundColor: "#000",
        }}
      >
        <StatusBar />
        <CategoryHeader title={name} cartCount={2} backgroundColor="#000" />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#FF6B00" />
          <Text style={styles.loadingText}>Loading category...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // 📋 Prepare SectionList data
  const sectionListData: SectionListDataType[] = [
    {
      title: "CategorySections",
      data: [{}],
    },
    {
      title: "ProductsSection",
      data: categoryData.products,
    },
  ];

  // 🎨 Render category sections (non-sticky part)
  const renderCategorySections = (): React.JSX.Element => {
    console.log("\n🎨 Rendering category sections:", categoryData.sections.length);

    return (
      <View style={styles.sectionsContainer}>
        {categoryData.sections.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No sections found</Text>
          </View>
        ) : (
          categoryData.sections.map((section: TypedCategorySection) => (
            <CategorySection
              key={section._id}
              section={section}
              onItemPress={onItemPress}
              onSeeAllPress={onSeeAllPress}
            />
          ))
        )}
      </View>
    );
  };

  // 🎨 Render product items in 2-column grid
  const renderProductItem = ({
    item,
    index,
  }: {
    item: Product;
    index: number;
  }): React.JSX.Element | null => {
    // Skip odd indices to create pairs
    if (index % 2 !== 0) return null;

    const nextItem = categoryData.products[index + 1];

    return (
      <View style={styles.productRow}>
        <View style={styles.productGridItem}>
          <ProductCardItem
            item={item}
            onPress={handleProductPress}
            onAddToCart={handleAddToCart}
            onFavoritePress={handleFavoritePress}
          />
        </View>
        {nextItem && (
          <View style={styles.productGridItem}>
            <ProductCardItem
              item={nextItem}
              onPress={handleProductPress}
              onAddToCart={handleAddToCart}
              onFavoritePress={handleFavoritePress}
            />
          </View>
        )}
      </View>
    );
  };

  // 🎨 Main render item handler for SectionList
  const renderSectionItem: SectionListRenderItem<
    unknown,
    SectionListDataType
  > = ({ section, item, index }) => {
    if (section.title === "CategorySections") {
      return renderCategorySections();
    }
    if (section.title === "ProductsSection") {
      return renderProductItem({ item: item as Product, index });
    }
    return null;
  };

  // 🎨 Render sticky section header (Filter Header)
  const renderSectionHeader = ({
    section,
  }: {
    section: SectionListData<unknown, SectionListDataType>;
  }): React.JSX.Element | null => {
    // Only show sticky header for ProductsSection
    if (section.title !== "ProductsSection") {
      return null;
    }
    return (
      <StickyFilterHeader
        filters={filterTab}
        activeFilter={activeFilter}
        onFilterPress={handleFilterPress}
      />
    );
  };

  // 🎨 Render footer
  const renderFooter = (): React.JSX.Element => {
    if (loadingMore && hasMore) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="small" color="#FF6B00" />
        </View>
      );
    }
    return <View style={styles.footerSpacer} />;
  };

  return (
    <SafeAreaView
      style={{
        paddingTop: Platform.OS === "android" ? 40 : 0,
        flex: 1,
        backgroundColor: "#000",
      }}
    >
      <StatusBar />
      <CategoryHeader title={name} cartCount={2} backgroundColor="#000" />

      <SectionList
        sections={sectionListData}
        keyExtractor={(item, index) => {
          if (item && typeof item === "object" && "_id" in item) {
            return (item as Product)._id;
          }
          return `item-${index}`;
        }}
        renderItem={renderSectionItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled={true}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        onRefresh={onRefresh}
        refreshing={refreshing}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !loading && categoryData.products.length === 0 ? (
            <View style={styles.centerContainer}>
              <Text style={styles.emptyText}>No products available</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    minHeight: 200,
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
  },
  sectionsContainer: {
    backgroundColor: "#FFFFFF",
    paddingBottom: 12,
  },
  emptyState: {
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#999",
  },
  listContent: {
    paddingBottom: 80,
    backgroundColor: "#F5F5F5",
  },
  productRow: {
    flexDirection: "row",
    paddingHorizontal: 2,
    marginBottom: 12,
    gap: 12,
  },
  productGridItem: {
    flex: 1,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },
  footerSpacer: {
    height: 20,
  },
});

export default CategoryScreen;