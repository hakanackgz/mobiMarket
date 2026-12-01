import React from 'react';
import { TabBarIconProps } from '../../model/ui/tabBarIconProps';
import { TABNAVIGATORROUTES } from '../../utils/routes';
import { Home2, ShoppingBag, Heart, User, Profile } from 'iconsax-react-nativejs';
const TabBarIcon: React.FC<TabBarIconProps> = ({
  size,
  name,
  focused,
  color,
}) => {
  switch (name) {
    case TABNAVIGATORROUTES.HOME:
      return (
        <Home2
          variant={focused ? 'Bold' : 'Outline'}
          size={size}
          color={color}
        />
      );
    case TABNAVIGATORROUTES.CART:
      return (
        <ShoppingBag
          variant={focused ? 'Bold' : 'Outline'}
          size={size}
          color={color}
        />
      );
    case TABNAVIGATORROUTES.FAVORITE:
      return (
        <Heart
          variant={focused ? 'Bold' : 'Outline'}
          size={size}
          color={color}
        />
      );
    case TABNAVIGATORROUTES.PROFILE:
      return (
        <Profile
          variant={focused ? 'Bold' : 'Outline'}
          size={size}
          color={color}
        />
      );
  }
};

export default TabBarIcon;
