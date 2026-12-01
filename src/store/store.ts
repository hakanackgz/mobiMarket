import { configureStore } from "@reduxjs/toolkit";
import productsSlice from "./slice/productsSlice"
import categoriesSlice from "./slice/categoriesSlice"
import authSlice from "./slice/authSlice"
import cartSlice from "./slice/cartSlice"
import favoriteSlice from "./slice/favoriteSlice"
import profileSlice from "./slice/profileSlice"
export const store=configureStore({
    reducer:{
        products:productsSlice,
        categories:categoriesSlice,
        auth:authSlice,
        cart:cartSlice,
        favorite:favoriteSlice,
        profile:profileSlice
    }
})


export type RootState=ReturnType<typeof store.getState>;
export type  AppDispatch = typeof store.dispatch;