import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Colors from '../../theme/colors';
import {
  ArrowRight2,
  LanguageCircle,
  Location,
  Lock,
  Login,
  LoginCurve,
  Logout,
  LogoutCurve,
  MessageQuestion,
  Notification,
  Security,
  SecuritySafe,
  User,
} from 'iconsax-react-nativejs';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { openModalForLogOut } from '../../store/slice/authSlice';

type Props = RouteType<'menuItem'>;

const MenuItem: React.FC<Props> = ({ item }) => {
  const dispatch: AppDispatch = useDispatch();
  const renderIcon = () => {
    switch (item.slug) {
      case 'edit':
        return <User size={25} />;
      case 'adress':
        return <Location size={25} />;
      case 'password':
        return <Lock size={25} />;
      case 'noti':
        return <Notification size={25} />;
      case 'securitiy':
        return <SecuritySafe size={25} />;
      case 'language':
        return <LanguageCircle size={25} />;
      case 'help':
        return <MessageQuestion size={25} />;
      case 'policies':
        return <Security size={25} />;
      case 'logout':
        return <LogoutCurve size={25} color={Colors.PRIMARY} />;
    }
  };

  const handlePressButton = () => {
    switch (item.slug) {
      case 'logout': {
        dispatch(openModalForLogOut());
      }
    }
  };
  return (
    <TouchableOpacity onPress={handlePressButton} style={styles.container}>
      <View>{renderIcon()}</View>
      <View style={{ flex: 1, paddingLeft: 10 }}>
        <Text
          style={{
            fontSize: 17,
            color: item.slug == 'logout' ? Colors.PRIMARY : Colors.BLACK,
            fontWeight: '500',
          }}
        >
          {item.title}
        </Text>
      </View>
      <View>
        <ArrowRight2 size={25} color="gray" />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.WHITE,
    marginVertical: 8,
    padding: 10,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    shadowColor: '#717171',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,

    elevation: 1,
  },
});

export default MenuItem;
