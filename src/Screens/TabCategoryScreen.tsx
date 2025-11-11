import { View, Text } from 'react-native'
import React from 'react'
import { TabsStackScreenProps } from '../Navigation/TabNavigator'

type Props = {}

const TabCategoryScreen = ({}:TabsStackScreenProps<"MainCategoryRoute">) => {
  return (
    <View>
      <Text>TabCategoryScreen</Text>
    </View>
  )
}

export default TabCategoryScreen