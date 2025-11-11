import { View, useWindowDimensions, ViewToken } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Animated, { ReduceMotion, scrollTo, useAnimatedRef, useAnimatedScrollHandler, useDerivedValue, useSharedValue } from 'react-native-reanimated'
// import { sliderParams } from '../../../Types/TypesParams';
import ImageSlider from './ImageSlider';
import SliderPagination from './SliderPagination';
import {produce} from "immer"
import { sliderParams } from '../../../Types/TypesParams';

interface SliderProps {
    slider:sliderParams[]
}

interface RenderItemParams {
    item:sliderParams;
    index:number
}
const BannerSlider = ({slider}:SliderProps) => {

    const [sliderData, setSliderData] = useState(slider)
    const [paginationIndex, setPaginationIndex] = useState(0)

    const scrollX = useSharedValue(0)
    const ref = useAnimatedRef<Animated.FlatList<any>>()
    const offset = useSharedValue(0)

    const [isAutoplay, setIsAutoplay] = useState(true)
    const interval = useRef<NodeJS.Timeout | null >(null)
    const {width} = useWindowDimensions()

    const renderSliderItem = ({item, index}:RenderItemParams)=>(

        <ImageSlider
        
            slideritems={{
                "imageUrl":item.imageUrl, "_id":item._id, "isActive":item.isActive
            }}

            index={index}
            scrollX={scrollX}

        />

    )

    const onScrollHandler = useAnimatedScrollHandler({
        onScroll:(e)=>{
            scrollX.value = e.contentOffset.x
        },
        onMomentumEnd:(e)=>{
            offset.value = e.contentOffset.x
        }
    })

    useEffect(()=>{
        if(isAutoplay === true){
            interval.current = setInterval(()=>{
                offset.value = offset.value + width
                ReduceMotion.Never
            }, 5000)
        }else{
            clearInterval(interval.current ?? undefined)
        }
    },[isAutoplay, offset, width])

    useDerivedValue(()=>{
        scrollTo(ref, offset.value, 0, true)
    })

    const onViewableItemsChanged = ({viewableItems}:{viewableItems:ViewToken[]})=>{
        if(
            viewableItems[0].index !== undefined &&
            viewableItems[0].index !== null

        ){
            setPaginationIndex(viewableItems[0].index % slider.length)
        }

    }

    const viewabilityConfig = {
        itemVisiblePercentThreshold:50
    }
    const viewabilityConfigCallbackPairs = useRef([
        {viewabilityConfig, onViewableItemsChanged}
    ])

    const onEndReachedHandler = ()=>{
        setSliderData(produce(draft=>{
            draft.push(...slider)
        }))
    }
    
  return (

    <View style={{backgroundColor:"#fff", marginVertical:5}}>
      <View style={{justifyContent:"center"}}>
        <Animated.FlatList 
            ref={ref}
            data={sliderData}
            keyExtractor={(_, index)=>`slider_items${index}`}
            renderItem={renderSliderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            onScroll={onScrollHandler}
            scrollEventThrottle={16}
            viewabilityConfigCallbackPairs={
                viewabilityConfigCallbackPairs.current
            }
            onEndReached={onEndReachedHandler}
            onEndReachedThreshold={0.5}
            
            onScrollBeginDrag={()=>{
                setIsAutoplay(false)
                ReduceMotion.Never
            }}
            onScrollEndDrag={()=>{
                setIsAutoplay(true)
                ReduceMotion.Never
            }}
        />

        <SliderPagination 
            pageItem={slider}
            pageIndex={paginationIndex}
            scrollX={scrollX}        
        />

      </View>
    </View>
  )
}

export default BannerSlider