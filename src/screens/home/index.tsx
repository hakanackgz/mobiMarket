import React, { useEffect } from 'react';
import { FlatList, SafeAreaView, Text, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { getSubCategories } from '../../store/actions/categoriesActions';
import Section from '../../components/home/section';
import Spinner from '../../components/ui/spinner';

type Props = RouteType<'index'>;

const Home: React.FC<Props> = ({ navigation, route }) => {
  const dispatch: AppDispatch = useDispatch();
  const { subCategories,pending } = useSelector((state: RootState) => state.categories);
  useEffect(() => {
    dispatch(getSubCategories({}));
  }, []);
  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <View style={defaultScreenStyle.container}>
        {
          pending?
          <Spinner/>
          :
          <FlatList
          data={subCategories}
          renderItem={({ item }) =><Section section={item}/>}
        />
        }
      </View>
    </SafeAreaView>
  );
};

export default Home;
