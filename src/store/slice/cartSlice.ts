import { createSlice } from '@reduxjs/toolkit';
import { addToChart, getCart, updateCart } from '../actions/cartActions';

const initialState = {
  cart: [],
  pendinCart: false,
  addCartPending: false,
  updatePending: false,
  numOfCartItems: 0,
  totalCartPrice: 0,
  modal: {
    visible: false,
    title: '',
    description: '',
    primaryTitle: '',
    secondaryTitle: '',
    status: 'info',
  },
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    openModal: state => {
      state.modal = {
        visible: true,
        title: 'Giriş Yap',
        description: 'Giriş yapılmdan sepete ürün eklenemez',
        primaryTitle: 'Giriş Yap',
        secondaryTitle: 'Vazgeç',
        status: 'info',
      };
    },
    closeModal: state => {
      state.modal = {
        visible: false,
        title: '',
        description: '',
        primaryTitle: '',
        secondaryTitle: '',
        status: 'info',
      };
    },
    resetChart: state => {
      (state.cart = []),
        (state.pendinCart = false),
        (state.addCartPending = false),
        (state.updatePending = false),
        (state.numOfCartItems = 0),
        (state.totalCartPrice = 0);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getCart.pending, state => {
        state.pendinCart = true;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.pendinCart = false;
        state.cart = action.payload?.products;
        state.numOfCartItems = action.payload?.numOfCartItems;
        state.totalCartPrice = action.payload.totalCartPrice;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.pendinCart = false;
      })
      .addCase(addToChart.pending, state => {
        state.addCartPending = true;
      })
      .addCase(addToChart.fulfilled, (state, action) => {
        state.addCartPending = false;
        state.modal = action.payload.modal;
      })
      .addCase(addToChart.rejected, (state, action) => {
        state.addCartPending = false;
      })
      .addCase(updateCart.pending, (state, action) => {
        state.updatePending = true;
      })
      .addCase(updateCart.fulfilled, (state, action) => {
        state.cart = action.payload.products;
        state.numOfCartItems = action.payload?.numOfCartItems;
        state.totalCartPrice = action.payload.totalCartPrice;
        state.updatePending = false;
      })
      .addCase(updateCart.rejected, (state, action) => {
        state.updatePending = false;
      });
  },
});
export const { openModal, closeModal ,resetChart} = cartSlice.actions;
export default cartSlice.reducer;
