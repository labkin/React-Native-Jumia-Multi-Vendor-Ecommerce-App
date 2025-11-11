import React, { useEffect, useState } from "react";
import { View, FlatList, StatusBar } from "react-native";
import axios from "axios";
import Header from "../Components/HomeComponent/Header";
import { CategoryItem, HomeSectionType, ProductItem } from "../Types/TypesParams";
import { API_BASE_URL } from "../../Config/Index";
import CategoryGrid from "../Components/HomeComponent/CategoryGrid";
import { FlashSalesSection } from "../Components/HomeComponent/FlashSalesSection";
import { ProductSection } from "../Components/HomeComponent/ProductSection";
import BannerSlider from "../Components/HomeComponent/BannerSliderComponent/BannerSlider";
import { bannerData } from "../Data/Data";
// import { apiClient } from "../apiCLient.ts/axios";

const Homescreen = () => {
  const [sections, setSections] = useState<HomeSectionType[]>([]);
  useEffect(() => {
    const fetchSections = async () => {
      const res = await axios.get(API_BASE_URL + "homeSection/getHomeSec");
      setSections(res.data)
      
    };
    fetchSections();
  }, []);

  const renderSection = ({ item: section }: { item: HomeSectionType }) => {
    if (section.type === "dealCategory") {
      return (
        <CategoryGrid
          key={section._id}
          data={section.categories as CategoryItem[]}
          layoutType="horizontal"
          numColumns={1} // ignored in horizontal
          // onCategoryPress={()=>nav.navigate("categoryRoute", {item})}
        />
      );
    }
    if (section.type === "bannerSlider") {
      return (
        <BannerSlider 
          slider={bannerData}
        />
      );
    }
    if (section.type === "homeCategory" || section.type === "featuredCategory") {
      return (
        <CategoryGrid
          key={section._id}
          data={section.categories as CategoryItem[]}
          layoutType="grid"
          numColumns={4}
          // onCategoryPress={()=>navigation.navigate("", {})}
        />
      );
    }
    if (section.type === "flashSale") {
      return (
        <FlashSalesSection
          key={section._id}
          data={section.products as ProductItem[]}
        />
      );
    }
    if (
      section.type === "product" ||
      section.type === "sponsored" ||
      section.type === "brandStore"
    ) {
      return (
        <ProductSection
          headerBgColor={section.headerBgColor}
          seeAll={section.seeAll}
          key={section._id}
          title={section.title}
          data={section.products as ProductItem[]}
          layout={section.layoutType || "horizontal"}
          numColumns={section.layoutType === "grid" ? 2 : 1}
        />
      );
    }
    return null;
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />
      <Header />

      <FlatList
        data={sections}
        keyExtractor={(item) => item._id}
        renderItem={renderSection}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<View style={{ height: 10 }} />}
      />
    </View>
  );
};

export default Homescreen;
