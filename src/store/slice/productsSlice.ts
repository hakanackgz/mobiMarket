import { createSlice } from '@reduxjs/toolkit';
import { getAllProducts, getSingleProducts } from '../actions/productsActions';

const initialState = {
  products: [],
  pending: false,
  error: null,
  statusCode: 0,
  singleProduct: null,
  singProductPending: false,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    resetValues: state => {
      state.products = [];
      state.pending = false;
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getAllProducts.pending, (state, action) => {
        state.pending = true;
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.products = action.payload.payload;
        state.pending = false;
        state.statusCode = action.payload.statusCode;
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.pending = false;
        state.statusCode = action.payload;
      })
      .addCase(getSingleProducts.pending, (state, action) => {
        state.singProductPending = true;
      })
      .addCase(getSingleProducts.fulfilled, (state, action) => {
        state.singleProduct = action.payload.payload;
        state.singProductPending = false;
        state.statusCode = action.payload.statusCode;
      })
      .addCase(getSingleProducts.rejected, (state, action) => {
        state.singProductPending = false;
        state.statusCode = action.payload;
      });
  },
});
export const { resetValues } = productsSlice.actions;
export default productsSlice.reducer;
