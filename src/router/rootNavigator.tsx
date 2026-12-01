import React,{useEffect} from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  AUTHROUTES,
  ONBOARDINGROUTES,
  PRODUCTSROUTES,
  TABNAVIGATORROUTES,
} from '../utils/routes';
import OnBoarding from '../screens/onBoarding';
import TabNavigator from './tabNavigator';
import Products from '../screens/products';
import ProductDetail from '../screens/products/productDetail';
import SignIn from '../screens/auth/signIn';
import SignUp from '../screens/auth/signUp';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppDispatch } from '../store/store';
import { useDispatch } from 'react-redux';
import { checkUser } from '../store/slice/authSlice';
const RootNavigator: React.FC = () => {
  const dispatch:AppDispatch=useDispatch()
  const Stack = createNativeStackNavigator();
  const getUser=async()=>{
    try {
      const user=await AsyncStorage.getItem("userData")
      if(user!==null)
        dispatch(checkUser(JSON.parse(user)))
    } catch (error) {
      console.log("check user error",error)
    }
  }
  useEffect(() => {
    getUser()
  }, [])
  
  return (
    <Stack.Navigator
        screenOptions={{
        headerBackTitle:"Back",
          headerBackButtonMenuEnabled:false
        }}
    >
      <Stack.Screen
        options={{
          headerShown: false,
        }}
        name={TABNAVIGATORROUTES.TABMENU}
        component={TabNavigator}
      />
      <Stack.Screen name={ONBOARDINGROUTES.ONBOARDING} component={OnBoarding} />
      <Stack.Screen
        name={PRODUCTSROUTES.PRODUCTS}
        component={Products}
      />
      <Stack.Screen
        name={PRODUCTSROUTES.PRODUCTSDETAIL}
        component={ProductDetail}
      />
        <Stack.Screen
        name={AUTHROUTES.SIGNIN}
        component={SignIn}
      />
        <Stack.Screen
        name={AUTHROUTES.SIGNUP}
        component={SignUp}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
