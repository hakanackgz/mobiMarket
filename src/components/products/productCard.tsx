import React from 'react';
import { Pressable, Text, StyleSheet, Image, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Colors from '../../theme/colors';
import AddFavoriteButton from '../favorite/addFavoriteButton';
import { screenWidth } from '../../utils/constanst';
import { useNavigation } from '@react-navigation/native';
import { PRODUCTSROUTES } from '../../utils/routes';

type Props = RouteType<'productCard'>;

const ProductCard: React.FC<Props> = ({ product }) => {
  const navigation=useNavigation()
  return (
    <Pressable
    onPress={()=>navigation.navigate(PRODUCTSROUTES.PRODUCTSDETAIL,{product:product})}
    style={styles.container}>
      <AddFavoriteButton productId={product.id}/>
      <Image source={{ uri: product.imageCover }} style={styles.image} />
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text
          numberOfLines={1}
          style={{ fontSize: 18, fontWeight: 'bold', marginVertical: 10 }}
        >
          {product.title}
        </Text>
        <Text style={{ fontSize: 14, color: Colors.INACTIVECOLOR }}>
          {product.brand.name}
        </Text>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginVertical: 10 }}>
          ${product.price}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    margin:10,
    width: screenWidth/2-20,
  },
  image: {
    width: screenWidth/2-20,
    height: screenWidth/2-20,
    borderRadius: 10,
  },
});

export default ProductCard;
