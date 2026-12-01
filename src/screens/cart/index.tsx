import React, { useEffect } from 'react';
import { SafeAreaView, Text, StyleSheet, View, FlatList } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import UserControl from '../../components/ui/userControl';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import { getCart } from '../../store/actions/cartActions';
import CartItem from '../../components/cart/cartItem';
import Spinner from '../../components/ui/spinner';
import Colors from '../../theme/colors';
import CustomButton from '../../components/ui/customButton';
import FullScreenLoading from '../../components/ui/fullScreenLoading';

type Props = RouteType<'index'>;

const Cart: React.FC<Props> = ({ navigation, route }) => {
  const dispatch: AppDispatch = useDispatch();
  const { isLogin } = useSelector((state: RootState) => state.auth);
  const { cart, pendinCart,totalCartPrice,updatePending } = useSelector((state: RootState) => state.cart);

  useEffect(() => {
    if (isLogin) dispatch(getCart());
  }, [isLogin]);

  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <FullScreenLoading visible={updatePending}/>
      <View style={defaultScreenStyle.container}>
        {isLogin ? (
          pendinCart ? (
            <Spinner />
          ) : (
            <View style={{ flex: 1 }}>
              <FlatList
                data={cart}
                renderItem={({ item }) => <CartItem product={item} />}
              />
              <View>
                <View
                  style={{
                    flexDirection: 'row',
                    borderColor: Colors.GRAY,
                    paddingVertical: 15,
                  }}
                >
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      paddingLeft: 20,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 16,
                        color: Colors.INACTIVECOLOR,
                        marginBottom: 5,
                      }}
                    >
                      Total Price
                    </Text>
                    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>${totalCartPrice}</Text>
                  </View>
                  <View
                    style={{
                      flex: 2,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <CustomButton title="Complate Sale" />
                  </View>
                </View>
              </View>
            </View>
          )
        ) : (
          <UserControl
            screen={'cart'}
            warningText="Sepetteki ürünleri görmek için lütfen giriş yapınız."
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default Cart;
