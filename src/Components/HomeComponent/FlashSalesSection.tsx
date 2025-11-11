import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { ProductItem } from "../../Types/TypesParams";
import { ProductCard } from "../Card/ProductCard";
import { Ionicons } from "@expo/vector-icons";

// Updated FlashSales Component using ProductCard
interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

export const FlashSalesSection: React.FC<{
  data: ProductItem[];
  onSeeAll?: () => void;
  initialTime?: { hours: number; minutes: number; seconds: number };
}> = ({ 
  data, 
  onSeeAll, 
  initialTime = { hours: 12, minutes: 5, seconds: 9 } 
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(initialTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const renderFlashSaleItem = ({ item, index }: { item: ProductItem; index: number }) => (
    <ProductCard
      item={item}
      onPress={()=>console.log("item pressed")}
      // width={150}
      // imageHeight={120}
      /*style={{
        marginRight: 12,
        marginLeft: index === 0 ? 20 : 0,
      }}*/
    />
  );

  return (
    <View style={{  marginVertical:5}}>
      {/* Flash Sale Header */}
      <View style={styles.flashSaleHeader}>
        <View style={styles.flashSaleHeaderContent}>
          <View style={styles.flashSaleLeft}>
            <Ionicons name='flash-outline' color="yellow" size={24} style={{padding:5}} />
            <View>
              <Text style={styles.saleText}>FLASH SALES</Text>
              <View style={styles.timerContainer}>
                <Text style={styles.time}>Time Left:</Text>
                
                <View style={styles.timeSegment}>
                  <Text style={styles.timeValue}>
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </Text>
                  <Text style={styles.timeUnit}>h</Text>
                  <Text style={styles.timeSeparator}>:</Text>
                </View>
                
                <View style={styles.timeSegment}>
                  <Text style={styles.timeValue}>
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </Text>
                  <Text style={styles.timeUnit}>m</Text>
                  <Text style={styles.timeSeparator}>:</Text>
                </View>
                
                <View style={styles.timeSegment}>
                  <Text style={styles.timeValue}>
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </Text>
                  <Text style={styles.timeUnit}>s</Text>
                </View>
              </View>
            </View>
          </View>
          
          <Pressable style={{padding:10}} onPress={onSeeAll}>
            <Text style={{color:"#fff", fontWeight:"bold"}}>SEE ALL</Text>
          </Pressable>
        </View>
      </View>

      {/* Products List */}
      <View style={{backgroundColor:"#fff"}}>
        <FlatList
          data={data}
          renderItem={renderFlashSaleItem}
          keyExtractor={(item) => item._id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 20, paddingVertical:5 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    // Flash Sale Styles
  flashSaleHeader: {
    backgroundColor: "red",
    padding: 10,
    marginVertical: 0,
  },
  flashSaleHeaderContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  flashSaleLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  saleText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#fff"
  },
  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  time: {
    fontSize: 14,
    color: "#fff"
  },
  timeSegment: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 5,
  },
  timeValue: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  timeUnit: {
    color: 'white',
    marginRight: 3,
  },
  timeSeparator: {
    color: 'white',
    fontWeight: "800",
  },
})

