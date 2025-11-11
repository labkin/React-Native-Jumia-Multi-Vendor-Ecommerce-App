// File: src/Components/CategorySection.tsx

import React from "react";
import { FlatList, StyleSheet, View, Text, ListRenderItem } from "react-native";
import {
  CategoryItem,
  CategorySectionProps,
  Brand,
  SubCategory,
  Product,
  TypedCategorySection,
} from "../Types/CategorySectionTypes";
import { SubCategoryCard } from "./Card/SubCategoryCard";
// import { ProductCard } from "./Card/CategoryCard/ProductCard";
import { SectionHeader } from "./SectionHeader";
import { BrandCard } from "./Card/BrandCard";
import { ProductCard } from "./Card/ProductCard";

interface LayoutConfig {
  horizontal: boolean;
  numColumns: number;
}

const layoutByType: Record<TypedCategorySection["type"], LayoutConfig> = {
  subcategories: { horizontal: false, numColumns: 3 },
  brands: { horizontal: false, numColumns: 3 },
  products: { horizontal: false, numColumns: 2 },
};

export const CategorySection = ({
  section,
  onItemPress,
  onSeeAllPress,
}: CategorySectionProps): React.JSX.Element => {
  const cfg: LayoutConfig = layoutByType[section.type];

  // Debug: Log section data
  console.log(`\n🎨 Rendering section: "${section.title}"`);
  console.log(`   Type: ${section.type}`);
  console.log(`   Layout: ${section.layoutStyle}`);
  console.log(`   Items count: ${section.items?.length || 0}`);
  console.log(`   ItemsPerRow: ${section.itemsPerRow}`);

  // Check if section has items
  if (!section.items || section.items.length === 0) {
    console.warn(`⚠️  Section "${section.title}" has no items!`);
  }

  // If layoutStyle is 'horizontal', override defaults
  const isHorizontal: boolean = section.layoutStyle === "horizontal";

  const columns: number = isHorizontal
    ? 1
    : section.itemsPerRow ?? cfg.numColumns;

  console.log(`   Final isHorizontal: ${isHorizontal}`);
  console.log(`   Final columns: ${columns}`);

  // ✅ NEW APPROACH: Render based on section.type instead of type guards
  const renderItem: ListRenderItem<CategoryItem> = ({ item, index }): React.JSX.Element | null => {
    console.log(`   Rendering item ${index + 1}:`, item._id);

    // Use section.type to determine which component to render
    if (section.type === "products") {
      const product = item as Product;
      console.log(`   ✅ Rendering as Product (based on section type)`);
      return <ProductCard item={product} onPress={() => onItemPress?.(item)} />;
    }
    
    if (section.type === "subcategories") {
      const subCategory = item as SubCategory;
      console.log(`   ✅ Rendering as SubCategory (based on section type)`);
      return (
        <SubCategoryCard
          subCategory={subCategory}
          onPress={() => onItemPress?.(item)}
        />
      );
    }
    
    if (section.type === "brands") {
      const brand = item as Brand;
      console.log(`   ✅ Rendering as Brand (based on section type)`);
      return (
        <BrandCard
          brand={brand}
          numColumns={columns}
          onPress={() => onItemPress?.(item)}
        />
      );
    }
    
    console.warn(`   ⚠️  Unknown section type: ${section.type}`);
    return null;
  };

  const keyExtractor = (item: CategoryItem, index: number): string => {
    return item._id || `item-${index}`;
  };

  const ItemSeparatorComponent = (): React.JSX.Element => (
    <View style={{ width: isHorizontal ? 12 : 0, height: isHorizontal ? 0 : 12 }} />
  );

  // Empty component for debugging
  const ListEmptyComponent = (): React.JSX.Element => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No items in "{section.title}"</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionHeader
        title={section.title}
        backgroundColor={section.titleColor}
        alignment={section.alignment}
        showSeeAll={section.showSeeAll}
        type={section.type}
        onSeeAllPress={() => onSeeAllPress?.(section)}
      />

      <FlatList<CategoryItem>
        data={section.items || []}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        horizontal={isHorizontal}
        numColumns={isHorizontal ? undefined : columns}
        key={isHorizontal ? "horizontal" : `grid-${columns}`}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.list,
          !isHorizontal && styles.gridList,
        ]}
        ItemSeparatorComponent={ItemSeparatorComponent}
        ListEmptyComponent={ListEmptyComponent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 10, backgroundColor:"#fff" },
  list: { paddingHorizontal: 8, paddingTop:2, paddingBottom: 2 },
  gridList: { paddingHorizontal: 8, paddingTop:2, paddingBottom: 4 },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 12,
    color: "#999",
    fontStyle: "italic",
  },
});