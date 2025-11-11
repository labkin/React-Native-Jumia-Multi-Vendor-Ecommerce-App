// File: src/Components/Card/BrandCard.tsx

import React from "react";
import { TouchableOpacity, StyleSheet, useWindowDimensions } from "react-native";
import { Image as ExpoImage } from "expo-image";
import { Brand } from "../../Types/CategorySectionTypes";

interface Props {
  brand: Brand;
  onPress?: () => void;
  numColumns?: number; // 🔹 from CategorySection
}

export const BrandCard: React.FC<Props> = ({ brand, onPress, numColumns=3}) => {
  const { width } = useWindowDimensions();
  // console.log("brand product..............", brand)

  // 🔹 Dynamically calculate width/height based on numColumns
  // const cardWidth = (width - 32 - (numColumns - 1) * 12) / numColumns;
  const cardWidth = (width - 1 - (numColumns - 10) * 20) / numColumns;
  const cardHeight = cardWidth * 0.50; // you can tweak ratio

  return (
    <TouchableOpacity
      style={[styles.container, { width: cardWidth, height: cardHeight }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <ExpoImage
        source={{ uri: brand.imageUrl[0] }}
        style={styles.image}
        contentFit="contain"
        transition={200}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f0f6fa",
    borderRadius: 12,
    // padding: 12,
    padding:5,
    // flexDirection:"row",
    // justifyContent:"space-between",
    // alignItems: "center",
    // justifyContent: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
});
