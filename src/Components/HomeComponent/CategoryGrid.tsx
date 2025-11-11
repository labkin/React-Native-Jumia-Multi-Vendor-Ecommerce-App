import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';

import { Image as ExpoImage } from "expo-image";
import { CategoryGridProps, CategoryItem } from '../../Types/TypesParams';
import { useNav } from '../../Context/NavContext';
import { screenWidth } from '../../Stylesheet/Constant';


// Define the CategoryItem interface if not imported

const CategoryGrid: React.FC<CategoryGridProps> = ({ 
  data,
  layoutType = 'horizontal',
  scrollEnabled = true,
  onCategoryPress,
  numColumns = 4,
  // itemSpacing = 5,
}) => {

  const nav = useNav()
  // Dynamic configuration based on layout type
  const isGrid = layoutType === 'grid';
  // const totalSpacing = itemSpacing * (numColumns - 1) + 40; // 40 for container padding
const itemWidth = isGrid ? (screenWidth - 1) / numColumns : 80;

const handleOnpress = async (item:CategoryItem) =>{
  nav.navigate("categoryRoute", {item})
}
  

  const renderCategoryItem = ({ item }: { item: CategoryItem }) => (
    <TouchableOpacity
      style={{
        marginHorizontal:isGrid ? 0 : 4,
        marginBottom: isGrid ? 10 : 5,
        alignItems: 'center',
      }}
      onPress={()=>handleOnpress(item)}
    
    >
      {/* Category Image Container */}
      <View
        style={{
          width: isGrid ? itemWidth * 0.9 : itemWidth * 0.95,
          height: itemWidth * 0.95,        
          borderRadius: isGrid ? 8 : 8,
          overflow: 'hidden',
          marginBottom: 8,
          backgroundColor: '#f5f5f5',
          elevation:2,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.1,
          shadowRadius: isGrid ? 2 : 1,
        }}
      >
        
        <ExpoImage
          source={{ uri: item.thumbnailUrl[0] }}
          style={{ width:"100%", height:"100%", borderRadius: 8 }}
          contentFit="contain"
          cachePolicy="disk"   // persistent caching
          transition={200}     // fade-in
        />
      </View>
      
      {/* Category Title */}
      <Text
        style={{
          fontSize: isGrid ? 11 : 12,
          fontWeight: isGrid ? '600' : 'bold',
          color: '#333',
          textAlign: 'center',
          lineHeight: isGrid ? 13 : 14,
          maxWidth: itemWidth,
        }}
        numberOfLines={2}
      >
        {item.name}
      </Text>
      
      
    </TouchableOpacity>
  );

  return (
    <View style={{ 
        
      marginVertical:5,
      paddingTop:5,
      paddingHorizontal: isGrid ? 5 : 0,
      backgroundColor:'#fff'
    }}>
      <FlatList
        data={data}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item._id}
        // Dynamic FlatList configuration
        horizontal={!isGrid}
        numColumns={isGrid ? numColumns : undefined}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scrollEnabled={layoutType === 'horizontal' ? scrollEnabled : false}
        columnWrapperStyle={isGrid ? { justifyContent: 'space-between' } : undefined}
        contentContainerStyle={{
          paddingHorizontal: isGrid ? 0 : 20,
          paddingVertical: isGrid ? 10 : 0,
        }}
      />
    </View>
  );
};

export default CategoryGrid;