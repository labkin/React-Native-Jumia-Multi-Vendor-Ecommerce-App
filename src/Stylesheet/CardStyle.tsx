import { StyleSheet, ViewStyle } from "react-native";
// import { Colors, screenHeight, Sizes } from "./Constant";

export const productCardStyles = StyleSheet.create({
  card: {
    // backgroundColor: "#fff",
    borderRadius: 8,
    margin: 8,
    overflow: "hidden",
    // borderWidth: 0.5,
    // borderColor: "#eee",
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 2,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 1,
  },
  discountText: {
    color: "#FF6B00",
    fontSize: 11,
    fontWeight: "700",
  },
  
    
  productImage: {
    width: "100%",
    backgroundColor: "#fff",
  },
  info: {
    padding: 8,
    flex: 1,
  },
  brandText: {
    fontSize: 11,
    color: "#777",
    marginBottom: 2,
  },
  titleText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  currentPrice: {
    fontSize: 15,
    fontWeight: "bold",
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
  },
});
