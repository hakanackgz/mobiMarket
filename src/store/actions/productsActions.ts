import { createAsyncThunk } from '@reduxjs/toolkit';
import { getRequest } from '../../service/verbs';
import { PRODUCTS_URLS } from '../../service/urls';

export const getAllProducts = createAsyncThunk(
  'products/getAllProducts',
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getRequest(params, PRODUCTS_URLS.PRODUCTS_URL);
      return { payload: response.data.data, statusCode: response.status };
    } catch (error) {
      const status = error?.response?.status;
      return rejectWithValue(status);
    }
  },
);
export const getSingleProducts = createAsyncThunk(
  'products/getSingleProducts',
  async (productId: string, { rejectWithValue }) => {
    const url = `${PRODUCTS_URLS.PRODUCTS_URL}/${productId}`;
    try {
      const response = await getRequest({}, url);
      console.log(response)
      return { payload: response.data.data, statusCode: response.status };
    } catch (error) {
      const status = error?.response?.status;
      return rejectWithValue(status);
    }
  },
);
