import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, FlatList } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import UserControl from '../../components/ui/userControl';
import MenuItem from '../../components/profile/menuItem';
import CustomModal from '../../components/ui/customModal';
import { closeModal, logOut } from '../../store/slice/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { resetChart } from '../../store/slice/cartSlice';
import { resetFavorite } from '../../store/slice/favoriteSlice';
type Props = RouteType<'index'>;

const Profile: React.FC<Props> = ({ navigation, route }) => {
  const dispatch: AppDispatch = useDispatch();
  const { isLogin, modal } = useSelector((state: RootState) => state.auth);
  const { profileMenu } = useSelector((state: RootState) => state.profile);
  const userLogOut = async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('userData');
      dispatch(logOut());
      dispatch(resetChart());
      dispatch(resetFavorite());
    } catch (error) {
      console.log('logout error', error);
    }
  };
  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <View style={defaultScreenStyle.container}>
        <CustomModal
          secondaryOnPress={() => dispatch(closeModal())}
          primaryOnPress={() => userLogOut()}
          modalValues={modal}
        />
        {isLogin ? (
          <View style={{ flex: 1 }}>
            <FlatList
              data={profileMenu}
              renderItem={({ item }) => <MenuItem item={item} />}
            />
          </View>
        ) : (
          <UserControl
            screen={'profile'}
            warningText="Profil bilgilerini görmek için lütfen giriş yapınız."
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});

export default Profile;
