import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import {Ionicons, MaterialCommunityIcons} from "@expo/vector-icons"
import { filterTabStyl } from '../../../Stylesheet/FilterTabStyl'
import { Colors } from '../../../Stylesheet/Constant'
import { filterTabParams } from '../../Types/FilterTabParams'
// import { menufilterParams } from '../../TypesCheck.tsx/TypesParams'




const MenuFilterTab = ({filterLabel, tabList}:filterTabParams) => {
  return (
    <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={filterTabStyl.Container}
    >
        <TouchableOpacity style={filterTabStyl.filterContent}>
            <View style={{transform:[{rotate:"90deg"}]}}>
                <MaterialCommunityIcons name="tune-vertical-variant" size={15} color={Colors.black} />
            </View>
            <Text style={filterTabStyl.filterLabel}>{filterLabel}</Text>
            <Ionicons name="caret-down" size={15} color={Colors.black} />
        </TouchableOpacity>
        {tabList?.map((list)=>(
            <TouchableOpacity key={list._id} style={filterTabStyl.filterContent}>
                <Text style={filterTabStyl.filterLabel}>{list.title}</Text>

            </TouchableOpacity>
        ))
        
        }

    </ScrollView>
  )
}

export default MenuFilterTab