import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Home from '../screens/home';
import Categories from '../screens/categories';
import { TABNAVIGATORROUTES } from '../utils/routes';
import Colors from '../theme/colors';

const TopTabNavigator: React.FC<Props> = ({ navigation, route }) => {
  const Tab = createMaterialTopTabNavigator();
  return (
    <Tab.Navigator
       screenOptions={{
        tabBarIndicatorStyle:{
            backgroundColor:Colors.PRIMARY,
            
        },
      }}
    >
      <Tab.Screen name={TABNAVIGATORROUTES.HOME} component={Home} />
      <Tab.Screen name={TABNAVIGATORROUTES.CATEGORY} component={Categories} />
    </Tab.Navigator>
  );
};
export default TopTabNavigator;
