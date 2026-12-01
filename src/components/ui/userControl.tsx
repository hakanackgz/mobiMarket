import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import Colors from '../../theme/colors';
import CustomButton from './customButton';
import { useNavigation } from '@react-navigation/native';
import { AUTHROUTES } from '../../utils/routes';
import { Bag, Heart, Profile, User } from 'iconsax-react-nativejs';
import { screenHeight } from '../../utils/constanst';

type Props = RouteType<'listEmpty'>;

const UserControl: React.FC<Props> = ({ warningText, screen }) => {
  const navigation = useNavigation();
  const getIcons = () => {
    switch (screen) {
      case 'cart':
        return <Bag size={75} variant="Bold" color={Colors.SUCCESS} />;
      case 'favorite':
        return <Heart size={75} variant="Bold" color={Colors.SUCCESS} />;
      case 'profile':
        return <Profile size={75} variant="Bold" color={Colors.SUCCESS} />;
    }
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          backgroundColor: Colors.SOFTGRAY,
          alignSelf: 'center',
          padding: 20,
          borderRadius: 100,
          marginBottom: screenHeight * 0.1,
        }}
      >
        {getIcons()}
      </View>
      <Text
        style={{
          fontSize: 16,
          textAlign: 'center',
          color: Colors.INACTIVECOLOR,
          fontWeight: '700',
          marginVertical: 20,
        }}
      >
        {warningText}
      </Text>
      <CustomButton
        title="Giriş Yap"
        onPress={() => navigation.navigate(AUTHROUTES.SIGNIN)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});

export default UserControl;
