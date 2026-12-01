import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import { Heart } from 'iconsax-react-nativejs';
import Colors from '../../theme/colors';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import {
  addFavorite,
  getFavoriteList,
  removeFavorite,
} from '../../store/actions/favoriteActions';
import CustomModal from '../ui/customModal';
import { closeModal, openModal } from '../../store/slice/favoriteSlice';
import { AUTHROUTES, TABNAVIGATORROUTES } from '../../utils/routes';
import { useNavigation } from '@react-navigation/native';

type Props = RouteType<'addFavoriteButton'>;

const AddFavoriteButton: React.FC<Props> = ({ productId }) => {
  const { favoriteList, favoritePending, modal } = useSelector(
    (state: RootState) => state.favorite,
  );
  const { isLogin } = useSelector((state: RootState) => state.auth);
  const navigation = useNavigation();
  const isFavorite = favoriteList.find(item => item.id == productId);
  const dispatch: AppDispatch = useDispatch();
  const handleFavorite = () => {
    if (isLogin) {
      if (isFavorite)
        dispatch(
          removeFavorite({
            productId: productId,
          }),
        );
      else
        dispatch(
          addFavorite({
            productId: productId,
          }),
        );
    } else dispatch(openModal());
  };
  return (
    <TouchableOpacity
      disabled={favoritePending}
      onPress={handleFavorite}
      style={styles.container}
    >
      <CustomModal
        modalValues={modal}
        secondaryOnPress={() => dispatch(closeModal())}
        primaryOnPress={() => {
          dispatch(closeModal());
          if (isLogin)
            navigation.navigate(TABNAVIGATORROUTES.TABMENU, {
              screen: TABNAVIGATORROUTES.FAVORITE,
            });
          else navigation.navigate(AUTHROUTES.SIGNIN);
        }}
      />
    <Heart
          size={20}
          color={isFavorite ? Colors.PRIMARY : Colors.WHITE}
          variant="Bold"
        />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.GRAY,
    padding: 8,
    borderRadius: 100,
    position: 'absolute',
    zIndex: 99,
    right: 10,
    top: 10,
  },
});

export default AddFavoriteButton;
