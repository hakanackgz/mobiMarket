import React, { useEffect } from 'react';
import { SafeAreaView, Text, StyleSheet, View, FlatList } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { getAllProducts } from '../../store/actions/productsActions';
import ProductCard from '../../components/products/productCard';
import Spinner from '../../components/ui/spinner';
import { resetValues } from '../../store/slice/productsSlice';
import ListEmpty from '../../components/ui/listEmpty';

type Props = RouteType<'index'>;

const Products: React.FC<Props> = ({ navigation, route }) => {
  const category = route?.params?.category;
  const { products, pending } = useSelector(
    (state: RootState) => state.products,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(
      getAllProducts({
        category: [category?.category, category._id],
      }),
    );
    return () => {
      dispatch(resetValues());
    };
  }, []);

  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <View style={defaultScreenStyle.container}>
        {pending ? (
          <Spinner />
        ) : (
          <FlatList
            ListEmptyComponent={<ListEmpty />}
            numColumns={2}
            data={products}
            renderItem={({ item }) => <ProductCard product={item} />}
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

export default Products;
