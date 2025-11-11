import { combineReducers } from "@reduxjs/toolkit";
import cartReducer from "./Slices/CartSlice"
import userReducer from "./Slices/UserSlice"
import vendorReducer from "./Slices/VendorSlice"
import orderReducer from "./Slices/OrderSlice"

const rootReducer = combineReducers({
  cart: cartReducer,
  user: userReducer,
  vendorOrders: vendorReducer,
  orders: orderReducer,
});

export default rootReducer;
