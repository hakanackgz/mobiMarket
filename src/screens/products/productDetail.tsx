import React, { useEffect } from 'react';
import { Text, ScrollView, View, Image, Alert } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { useDispatch, useSelector } from 'react-redux';
import { getSingleProducts } from '../../store/actions/productsActions';
import { RootState } from '../../store/store';
import Spinner from '../../components/ui/spinner';
import { screenHeight, screenWidth } from '../../utils/constanst';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import { ShoppingBag, Star, Star1 } from 'iconsax-react-nativejs';
import Colors from '../../theme/colors';
import CustomButton from '../../components/ui/customButton';
import Count from '../../components/products/count';
import AddFavoriteButton from '../../components/favorite/addFavoriteButton';
import { AUTHROUTES, TABNAVIGATORROUTES } from '../../utils/routes';
import CustomModal from '../../components/ui/customModal';
import { closeModal, openModal } from '../../store/slice/cartSlice';
import { addToChart } from '../../store/actions/cartActions';

type Props = RouteType<'productDetail'>;

const ProductDetail: React.FC<Props> = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const product = route.params.product;
  const { singProductPending, singleProduct } = useSelector(
    (state: RootState) => state.products,
  );
  const { modal,addCartPending } = useSelector((state: RootState) => state.cart);
  const { isLogin } = useSelector((state: RootState) => state.auth);
  useEffect(() => {
    dispatch(getSingleProducts(product?.id));
  }, []);
  const handleAddToCart = () => {
    if (isLogin) {
      dispatch(
        addToChart({
          productId: singleProduct.id,
        }),
      );
    } else {
      dispatch(openModal());
    }
  };
  return (
    <View style={{ flex: 1, paddingBottom: 30, backgroundColor: Colors.WHITE }}>
      <CustomModal
        modalValues={modal}
        secondaryOnPress={() => dispatch(closeModal())}
        primaryOnPress={() => {
          dispatch(closeModal());
          if (isLogin)
            navigation.navigate(TABNAVIGATORROUTES.TABMENU, {
              screen: TABNAVIGATORROUTES.CART,
            });
          else navigation.navigate(AUTHROUTES.SIGNIN);
        }}
      />
      {singProductPending ? (
        <Spinner />
      ) : (
        <View style={defaultScreenStyle.container}>
          <ScrollView>
            <View>
              <AddFavoriteButton productId={product.id} />
              <Image
                source={{ uri: singleProduct?.imageCover }}
                style={{
                  width: screenWidth,
                  height: screenHeight * 0.3,
                  resizeMode: 'contain',
                }}
              />
            </View>
            <View style={{ marginVertical: 20, paddingHorizontal: 15 }}>
              <Text style={{ fontSize: 18, fontWeight: '500' }}>
                {singleProduct?.title}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: 10,
                }}
              >
                <Star1 variant="Bold" color={Colors.YELLOW} />
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: '800' }}>
                    {' '}
                    {singleProduct?.ratingsAverage}
                  </Text>
                  <Text
                    style={{ color: Colors.INACTIVECOLOR }}
                  >{`  (${singleProduct?.reviews.length} Review)`}</Text>
                </View>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '700',
                    marginVertical: 10,
                  }}
                >
                  Description
                </Text>
                <Text style={{ fontSize: 16 }}>
                  {singleProduct?.description}
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: '700',
                    marginVertical: 10,
                  }}
                >
                  Brand
                </Text>
                <Text style={{ fontSize: 16 }}>
                  {singleProduct?.brand.name}
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '700',
                    marginVertical: 10,
                  }}
                >
                  Category
                </Text>
                <Text style={{ fontSize: 16 }}>
                  {singleProduct?.category.name}
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '700',
                    marginVertical: 10,
                  }}
                >
                  Subcategory
                </Text>
                <Text style={{ fontSize: 16 }}>
                  {singleProduct?.subcategory[0].name}
                </Text>
              </View>
            </View>
          </ScrollView>
          <View>
            <View
              style={{
                flexDirection: 'row',
                borderColor: Colors.GRAY,
                paddingVertical: 15,
              }}
            >
              <View
                style={{ flex: 1, justifyContent: 'center', paddingLeft: 20 }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    color: Colors.INACTIVECOLOR,
                    marginBottom: 5,
                  }}
                >
                  Price
                </Text>
                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
                  ${singleProduct?.price}
                </Text>
              </View>
              <View
                style={{
                  flex: 2,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <CustomButton
                pending={addCartPending}
                  onPress={handleAddToCart}
                  left={<ShoppingBag size={24} color={Colors.WHITE} />}
                  title="Add to Cart"
                />
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default ProductDetail;