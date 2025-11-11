import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { secType, TypedCategorySection } from "../Types/CategorySectionTypes";
// import { SectionType } from "../Types/CategorySectionTypes";

type Props = {
  title: string;
  backgroundColor?: string; // backend override
  alignment?: "left" | "center" | "right";
  showSeeAll?: boolean;
  onSeeAllPress?: () => void;
  type?: secType;
  // type?:TypedCategorySection
};

const DEFAULT_HEADER_COLOR = "#ffffff";

export const SectionHeader: React.FC<Props> = ({
  title,
  backgroundColor,
  alignment,
  showSeeAll,
  onSeeAllPress,
}) => {
  // 🔹 fallback for background
  const resolvedBackground = backgroundColor || DEFAULT_HEADER_COLOR;

  // 🔹 fallback for alignment
  let resolvedAlignment: "left" | "center" | "right" = alignment || "left";
  if (showSeeAll && resolvedAlignment === "center") {
    resolvedAlignment = "left"; // force row when SEE ALL exists
  }

  return (
    <View style={[styles.container, { backgroundColor: resolvedBackground }]}>
      <View
        style={[
          styles.titleContainer,
          resolvedAlignment === "center" && { justifyContent: "center", flex: 1 },
          resolvedAlignment === "right" && { justifyContent: "flex-end", flex: 1 },
        ]}
      >
        <Text style={styles.title}>{title}</Text>
      </View>

      {showSeeAll && resolvedAlignment !== "center" ? (
        <TouchableOpacity onPress={onSeeAllPress}>
          <Text style={styles.seeAll}>SEE ALL</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent:"space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    // borderTopLeftRadius: 8,
    // borderTopRightRadius: 8,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "800",
    // color: "#2c3e50",
    color:"#000"
  },
  seeAll: {
    fontSize: 12,
    fontWeight: "800",
    color: "#000",
    marginLeft: "auto",
  },
});
