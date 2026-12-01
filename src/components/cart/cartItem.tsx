import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { screenHeight, screenWidth } from '../../utils/constanst';
import Colors from '../../theme/colors';
import Count from '../products/count';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { updateCart } from '../../store/actions/cartActions';
import { useNavigation } from '@react-navigation/native';
import { PRODUCTSROUTES } from '../../utils/routes';

interface Props {}

const CartItem: React.FC<Props> = ({ product }) => {
  const dispatch: AppDispatch = useDispatch();
  const navigation = useNavigation();
  console.log("elemean",product)
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(PRODUCTSROUTES.PRODUCTSDETAIL, {product: product.product })
      }
      style={styles.container}
    >
      <View>
        <Image
          source={{ uri: product.product.imageCover }}
          style={{
            width: screenWidth * 0.25,
            height: screenHeight * 0.15,
            resizeMode: 'cover',
            borderRadius: 10,
          }}
        />
      </View>
      <View style={{ paddingLeft: 10, flex: 1 }}>
        <Text numberOfLines={2} style={{ fontSize: 18, fontWeight: '600' }}>
          {product.product.title}
        </Text>
        <Text
          style={{ fontSize: 16, marginTop: 5, color: Colors.INACTIVECOLOR }}
        >
          Brand:{product.product.brand.name}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <Count
            handleChangeCount={count =>
              dispatch(
                updateCart({
                  count: count,
                  productId: product.product.id,
                }),
              )
            }
            count={product.count}
          />
          <View>
            <Text style={{ fontSize: 18 }}>
              ${' '}
              <Text style={{ fontWeight: 'bold', fontSize: 22 }}>
                {product.price}
              </Text>
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

CartItem.defaultProps = {};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    marginVertical: 5,
    padding: 5,
  },
});

export default CartItem;
