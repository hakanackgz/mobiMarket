import React, { useEffect } from 'react';
import { SafeAreaView, Text, StyleSheet, View, FlatList } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import UserControl from '../../components/ui/userControl';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { getFavoriteList } from '../../store/actions/favoriteActions';
import ProductCard from '../../components/products/productCard';
import Spinner from '../../components/ui/spinner';

type Props = RouteType<'index'>;

const Favorite: React.FC<Props> = ({ navigation, route }) => {
  const { isLogin } = useSelector((state: RootState) => state.auth);
  const { favoriteList, pending } = useSelector(
    (state: RootState) => state.favorite,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    if (isLogin) dispatch(getFavoriteList());
  }, [isLogin]);

  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <View style={defaultScreenStyle.container}>
        {isLogin ? (
          <View style={styles.container}>
            {pending ? (
              <Spinner />
            ) : (
              <FlatList
                numColumns={2}
                data={favoriteList}
                renderItem={({ item }) => <ProductCard product={item} />}
              />
            )}
          </View>
        ) : (
          <UserControl
            screen={'favorite'}
            warningText="Favori ürünleri görmek için lütfen giriş yapınız."
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Favorite;
