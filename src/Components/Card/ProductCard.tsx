
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Image as ExpoImage } from "expo-image";
import { Product } from "../../Types/CategorySectionTypes";
import { productCardStyles } from "../../Stylesheet/CardStyle";


const { width } = Dimensions.get("window");

interface ProductCardProps {
  item: Product;
  layout?: "grid" | "horizontal";
  numColumns?: number;
  showBrand?: boolean;
  priceColor?: string;
  onPress:()=>void
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  layout = "horizontal",
  numColumns = 2,
  showBrand = false,
  priceColor = "#FF6B35",
}) => {
  // Card width adapts to grid vs horizontal layout
  const cardWidth =
    layout === "grid" ? width / numColumns - 16 : 160;

  return (
    <TouchableOpacity style={[productCardStyles.card, { width: cardWidth }]}>
      {/* 🔹 Discount Badge */}
      {item.discount && (
        <View style={productCardStyles.discountBadge}>
          <Text style={productCardStyles.discountText}>{item.discount}</Text>
        </View>
      )}

      {/* 🔹 Product Image */}
      <ExpoImage
        source={{ uri: item.imageUrl?.[0]}}
        style={[
          productCardStyles.productImage,
          { height: layout === "grid" ? 140 : 120 },
        ]}
        // resizeMode="contain"
        contentFit="contain"
      />

      {/* 🔹 Product Info */}
      <View style={productCardStyles.info}>
        {showBrand && item.brand && (
          <Text style={productCardStyles.brandText} numberOfLines={1}>
            {item.brand}
          </Text>
        )}

        <Text style={productCardStyles.titleText} numberOfLines={1}>
          {item.name}
        </Text>

        {/* 🔹 Price Section */}
        <View style={productCardStyles.priceRow}>
          <Text style={[productCardStyles.currentPrice, { color: priceColor }]}>
            ₦{item.price}
          </Text>
          {item.originalPrice && (
            <Text style={productCardStyles.originalPrice}>₦{item.originalPrice}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

