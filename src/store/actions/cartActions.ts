import { createAsyncThunk } from '@reduxjs/toolkit';
import { getRequest, postRequest, putRequest } from '../../service/verbs';
import { CART_URLS } from '../../service/urls';

export const getCart = createAsyncThunk(
  'cart/getCart',
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getRequest(params, CART_URLS.CART_URL);
      return {
        products: response.data.data.products,
        numOfCartItems: response.data.numOfCartItems,
        totalCartPrice:response.data.data.totalCartPrice
      };
    } catch (error) {
    return  rejectWithValue(error);
    }
  },
);
export const addToChart = createAsyncThunk(
  'cart/addToChart',
  async (payload: object, { rejectWithValue }) => {
    try {
      const response = await postRequest(payload, CART_URLS.CART_URL);
      if (response.status == 200) {
        const modal = {
          visible: true,
          title: 'Ürün Sepete Eklendi',
          description: 'Ürün başarılı bir şekilde sepete eklendi.',
          primaryTitle: 'Sepete Git',
          secondaryTitle: 'Kapat',
          status: 'success',
        };
        return { modal: modal };
      }
      console.log('response', response);
      return response.data.data;
    } catch (error) {
    return  rejectWithValue(error);
    }
  },
);
export const updateCart = createAsyncThunk(
  'cart/updateCart',
  async (values: object, { rejectWithValue }) => {
    try {
      const url=`${CART_URLS.CART_URL}/${values.productId}`
      const payload={
        count:values.count
      }
      const response = await putRequest(payload, url);
      return {
        products: response.data.data.products,
        numOfCartItems: response.data.numOfCartItems,
        totalCartPrice:response.data.data.totalCartPrice
      };
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);