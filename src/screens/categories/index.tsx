import React, { useEffect } from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { getCategories } from '../../store/actions/categoriesActions';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import CategoryCard from '../../components/categories/categoryCard';

type Props = RouteType<'index'>;

const Categories: React.FC<Props> = ({ navigation, route }) => {
  const { categories } = useSelector((state: RootState) => state.categories);
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getCategories({}));
  }, []);

  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <View style={defaultScreenStyle.container}>
        <FlatList
          data={categories}
          renderItem={({ item }) => <CategoryCard category={item}/>}
        />
      </View>
    </SafeAreaView>
  );
};
export default Categories;
