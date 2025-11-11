import { View, Text } from 'react-native'
import React from 'react'
import { TabsStackScreenProps } from '../Navigation/TabNavigator'

type Props = {}

const Whitelistscreen = ({navigation, route}:TabsStackScreenProps<"WhitelistRoute">) => {
  return (
    <View>
      <Text>Whitelistscreen</Text>
    </View>
  )
}

export default Whitelistscreen