import {BottomTabScreenProps, createBottomTabNavigator} from "@react-navigation/bottom-tabs"
import { CompositeScreenProps } from "@react-navigation/native";
// import { RootStackScreenProps } from "./RootNavigation";
import {Entypo, AntDesign, Ionicons} from "@expo/vector-icons"
import MainCategoryscreen from "../Screens/MainCategories";
import { RootStackScreenProps } from "./RootNavigator";
import Cartscreen from "../Screens/CartScreen";
import Whitelistscreen from "../Screens/WhiteListScreen";
import Profilescreen from "../Screens/ProfileScreen";
import Homescreen from "../Screens/HomeScreen";


export type TabsStackParams = {
    HomeRoute:undefined;
    MainCategoryRoute:undefined;
    CartRoute:undefined;
    WhitelistRoute:undefined;
    ProfileRoute:undefined;
}

const TabsStack = createBottomTabNavigator<TabsStackParams>()

export type TabsStackScreenProps<T extends keyof TabsStackParams> = 
CompositeScreenProps<BottomTabScreenProps<TabsStackParams, T>,
RootStackScreenProps<"TabsStack">>

const TabsNavigator =()=>{
    return(
    
        <TabsStack.Navigator
            screenOptions={{
                tabBarShowLabel:false, 
                tabBarHideOnKeyboard:true
            }}
        >
            <TabsStack.Screen
                name="HomeRoute" component={Homescreen}
                options={{headerShown:false,
                tabBarIcon:({focused})=>focused ? (
                        <Entypo name="home" size={24} color="#008E97" />
        
                    ):(
                        <AntDesign name="home" size={24} color="#000" />
            
                    )
                }}
            />

            <TabsStack.Screen
                name="MainCategoryRoute" component={MainCategoryscreen}
                options={{headerShown:false,
                    tabBarIcon:({focused})=>focused ? (
                        
                        <AntDesign name="menu" size={24} color="#008E97" />
                
                    ):(
                    
                        <AntDesign name="menu" size={24} color="#000" />
                    
                    )
                }}
            />

            <TabsStack.Screen
                name="CartRoute" component={Cartscreen}
                options={{headerShown:false,
                    tabBarIcon:({focused})=>focused ? (
                        
                        <AntDesign name="shopping-cart" size={24} color="#008E97" />
                
                    ):(
                    
                        <AntDesign name="shopping-cart" size={24} color="#000" />
                    
                    )
                }}
            />

            <TabsStack.Screen
                name="WhitelistRoute" component={Whitelistscreen}
                options={{headerShown:false,
                    tabBarIcon:({focused})=>focused ? (
                        
                        <AntDesign name="heart" size={24} color="#008E97" />
                
                    ):(
                    
                        <AntDesign name="heart" size={24} color="#000" />
                    
                    )
                }}
            />
            <TabsStack.Screen
                name="ProfileRoute" component={Profilescreen}
                options={{headerShown:false,
                    tabBarIcon:({focused})=>focused ? (
                        
                        <Ionicons name="person" size={24} color="#008E97" />
                
                    ):(
                    
                        <Ionicons name="person-outline" size={24} color="#000" />
                    
                    )
                }}
            />

        </TabsStack.Navigator>
                
    )
}

export default TabsNavigator