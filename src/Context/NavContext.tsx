// src/Context/NavContext.tsx
import React, { createContext, useContext } from "react";
import { useNavigation, CompositeNavigationProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { RootStackParams } from "../Navigation/RootNavigator";
import { TabsStackParams } from "../Navigation/TabNavigator";

//Define navigation type
type AppNavigation = CompositeNavigationProp<
  NativeStackNavigationProp<RootStackParams>,
  BottomTabNavigationProp<TabsStackParams>
>;

//Context type
interface NavigationContextType {
  navigation: AppNavigation;
}

//Create context
const NavContext = createContext<NavigationContextType | null>(null);

//Provider
export const NavProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigation = useNavigation<AppNavigation>();
  return (
    <NavContext.Provider value={{ navigation }}>
      {children}
    </NavContext.Provider>
  );
};

//Custom hook (so you don’t repeat useContext everywhere)
export const useNav = () => {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used inside NavProvider");
  return ctx.navigation;
};

export default NavContext;
