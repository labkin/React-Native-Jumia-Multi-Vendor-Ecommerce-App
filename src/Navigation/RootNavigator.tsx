import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {NavigatorScreenParams} from "@react-navigation/native"
import TabsNavigator, { TabsStackParams } from "./TabNavigator"
import Categoryscreen from "../Screens/CategoryScreen"


export type RootStackParams = {
    TabsStack:NavigatorScreenParams<TabsStackParams>
    categoryRoute:{
        item:{
            _id: string;
            name: string;
            slug: string;
            imageUrl?: string[];
            thumbnailUrl:string[]
            catType: "homeCategory" | "dealCategory" | "featuredCategory"; //based on your backend catType
            parent?: string;
            createdAt: string;
            updatedAt: string;
        }
    }
   
    productDetailsRoute: {
        item:{
            _id: string;
        price: number;
        name?:string;
        images:[string];
        oldPrice?: number;
        inStock?: boolean;
        description?: string;
        delivery?: string;
        category?: string;
        length?:number;
        quantity:number;
        screenName?:string;
        }
    };

    
}

const RootStack = createNativeStackNavigator<RootStackParams>();

export type RootStackScreenProps<T extends keyof RootStackParams> =
NativeStackScreenProps<RootStackParams, T>;

const RootNavigator = ()=>{
    return(
        <RootStack.Navigator>
            <RootStack.Screen
                name="TabsStack"
                component={TabsNavigator}
                options={{headerShown:false}}
            />

            <RootStack.Screen 
                name="categoryRoute"
                component={Categoryscreen}
                options={{headerShown:false}}
            />
           
           
        </RootStack.Navigator>
    )
}


export default RootNavigator

