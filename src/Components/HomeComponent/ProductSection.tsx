// Components/HomeComponent/ProductSection.tsx
import React from "react";
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  Alert,
} from "react-native";
import { ProductItem } from "../../Types/TypesParams";
import { ProductCard } from "../Card/ProductCard";

const { width } = Dimensions.get("window");

interface ProductSectionProps {
  title: string;
  data: ProductItem[];
  layout: "grid" | "horizontal";
  numColumns?: number; // defaults will be set below
  headerBgColor?: string;
  seeAll?:boolean
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  title,
  data,
  layout,
  numColumns = layout === "grid" ? 2 : 1,
  // headerBgColor = "#fff",
  headerBgColor,
  seeAll
}) => {
  return (
    <View style={styles.section}>
      {/* Section Header */}
      {title ? (
        <View style={[styles.header, { backgroundColor: headerBgColor }]}>
          <Text style={styles.headerText}>{title}</Text>
          {seeAll && 
            <Pressable onPress={()=>Alert.alert("hi")}>
              <Text style={styles.headerText}>SEE ALL</Text>
            </Pressable> 
          }
        </View>
      ) : null}

      {/* Products */}
      <FlatList
        data={data}
        key={numColumns} // re-render list if switching layouts
        horizontal={layout === "horizontal"}
        numColumns={layout === "grid" ? numColumns : 1}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            style={[
              layout === "grid"
                ? { width: width / numColumns - 16, margin: 8 }
                : { width: 160, marginRight: 12 },
            ]}
          >
            <ProductCard item={item} onPress={()=>console.log("item pressed")} />
          </View>
        )}
        keyExtractor={(item) => item._id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginVertical: 10,
    backgroundColor:"#fff"
  },
  header: {
    flexDirection:"row",
    justifyContent:"space-between",
    padding: 10,
    borderRadius: 6,
    marginBottom: 8,
  },
  headerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
});
