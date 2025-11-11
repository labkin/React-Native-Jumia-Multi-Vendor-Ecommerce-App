
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image as ExpoImage } from "expo-image";
import { SubCategory } from "../../Types/CategorySectionTypes";

interface Props {
  subCategory: SubCategory;
  onPress?: () => void;
}

export const SubCategoryCard: React.FC<Props> = ({ subCategory, onPress }) => {
  const { name, imageUrl, productCount } = subCategory;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {imageUrl?.[0] && (
        <ExpoImage
          source={{ uri: imageUrl[0] }}
          style={styles.image}
          contentFit="cover"
          cachePolicy="disk"
          transition={200}
        />
      )}

      {/*<Text numberOfLines={1} style={styles.name}>
        {name}
      </Text>*/}

      {productCount ? (
        <Text style={styles.count}>{productCount} items</Text>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 125,
    height: 160,
    // marginHorizontal: 6,
    // borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 5,
  },
  image: {
    width: "100%",
    height: "100%",
    // borderRadius: 35,
    marginBottom: 8,
  },
  name: {
    fontSize: 12,
    fontWeight: "700",
    color: "#222",
  },
  count: {
    fontSize: 10,
    color: "#666",
    marginTop: 2,
  },
});
