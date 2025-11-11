import {Dimensions} from 'react-native'
import React, { memo } from 'react'
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated'
import { sliderItemParams } from '../../../Types/TypesParams'
import { Image as ExpoImage } from "expo-image";

const {width} = Dimensions.get("screen")

const ImageSlider = memo(({slideritems, index, scrollX}:sliderItemParams) => {

    const animatedStyle = useAnimatedStyle(()=>{
        return {
            transform:[
                {
                    translateX:interpolate(
                        scrollX.value,
                        [(index -1) * width, index*width, (index +1)*width],
                        [-width*0.18, 0,  width*0.18],
                        Extrapolation.CLAMP
                    )
                },
                {
                    scale:interpolate(
                        scrollX.value,
                        [(index -1) * width, index*width, (index +1)*width],
                        [0.9, 1, 0.9],
                        Extrapolation.CLAMP
                    )
                }
            ]
        }
    })
  return (
   <Animated.View 
    style={[{
        position:"relative", justifyContent:"center", alignItems:"center", width:width,
    }, animatedStyle]}

    key={slideritems._id}
   >
    <ExpoImage 
    source={{uri:slideritems.imageUrl}}
    style={{
        width:width -60, height:150, borderRadius:20
    }}
    />

   </Animated.View>
  )
})

export default ImageSlider