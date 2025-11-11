import { View} from 'react-native'
import React from 'react'
import Animated from 'react-native-reanimated'
import { PaginationParams } from '../../../Types/TypesParams'

type Props = {}

const SliderPagination = ({pageItem, pageIndex}:PaginationParams) => {
  return (
    <View
        style={{
            flexDirection:"row", height:40, justifyContent:"center", alignItems:"center"
        }}
    >
        {pageItem.map((_, index)=>(
            <Animated.View 
                key={index}
                style={[{
                    backgroundColor:pageIndex === index? "yellow":"green",
                    height:8, width:8, marginHorizontal:2, borderRadius:8
                }]}
            />
        ))}
     
    </View>
  )
}

export default SliderPagination