import React from 'react';
import { Pressable, Text, StyleSheet, Image } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Colors from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { PRODUCTSROUTES } from '../../utils/routes';

type Props = RouteType<'categoryCard'>;

const CategoryCard: React.FC<Props> = ({ category }) => {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(PRODUCTSROUTES.PRODUCTS, { category: category })
      }
      style={styles.container}
    >
      <Text style={styles.name}>{category.name}</Text>
      <Image source={{ uri: category.image }} style={styles.image} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 5,
    resizeMode: 'cover',
  },
  name: {
    position: 'absolute',
    zIndex: 99,
    fontSize: 24,
    fontWeight: 'bold',
    top: 5,
    left: 5,
    backgroundColor: Colors.PRIMARY,
    minWidth: 200,
    color: Colors.WHITE,
    padding: 5,
  },
});

export default CategoryCard;
