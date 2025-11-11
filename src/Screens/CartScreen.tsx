import { View, Text } from 'react-native'
import React from 'react'
import { TabsStackScreenProps } from '../Navigations/TabsNavigation'

type Props = {}

const Cartscreen = ({navigation, route}:TabsStackScreenProps<"CartRoute">) => {
  return (
    <View>
      <Text>Cartscreen</Text>
    </View>
  )
}

export default Cartscreen