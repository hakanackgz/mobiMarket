import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TABNAVIGATORROUTES } from '../utils/routes';
import Home from '../screens/home';
import Profile from '../screens/profile';
import Favorite from '../screens/favorite';
import Cart from '../screens/cart';
import { Text } from 'react-native';
import TabBarIcon from '../components/router/tabBarIcon';
import Colors from '../theme/colors';
import HeaderRight from '../components/router/headerRight';
import TopTabNavigator from './topTabNavigator';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
const TabNavigator: React.FC = () => {
  const {numOfCartItems}=useSelector((state:RootState)=>state.cart)
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: {
          height: 100,
        },
        tabBarItemStyle: {
          alignSelf: 'center',
          top: 10,
        },
        tabBarLabelStyle: {
          marginTop: 5,
          fontSize: 11,
        },
        tabBarIcon: ({ size, focused, color }) => (
          <TabBarIcon
            size={27}
            focused={focused}
            color={color}
            name={route.name}
          />
        ),
        headerRight:()=><HeaderRight/>,
        tabBarActiveTintColor: Colors.PRIMARY,
        tabBarInactiveTintColor: Colors.INACTIVECOLOR,
        headerShadowVisible:false,
      })}
    >
      <Tab.Screen name={TABNAVIGATORROUTES.TOPTABMENU} component={TopTabNavigator} />
      <Tab.Screen
      options={{
        tabBarBadge:numOfCartItems,
      tabBarBadgeStyle:{
        backgroundColor:Colors.SUCCESS,
        color:Colors.WHITE
      }
      }}
      name={TABNAVIGATORROUTES.CART} component={Cart} />
      <Tab.Screen name={TABNAVIGATORROUTES.FAVORITE} component={Favorite} />
      <Tab.Screen name={TABNAVIGATORROUTES.PROFILE} component={Profile} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
