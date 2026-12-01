import { createAsyncThunk } from '@reduxjs/toolkit';
import { deleteRequest, getRequest, postRequest } from '../../service/verbs';
import { FAVORITE_URLS } from '../../service/urls';
import { useDispatch } from 'react-redux';

export const getFavoriteList = createAsyncThunk(
  'favorite/getFavoriteList',
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getRequest(
        params,
        FAVORITE_URLS.FAVORITE_LIST_URL,
      );
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.message);
    }
  },
);
export const addFavorite = createAsyncThunk(
  'favorite/addFavorite',
  async (payload: object, { rejectWithValue,dispatch }) => {
    try {
      const response = await postRequest(
        payload,
        FAVORITE_URLS.FAVORITE_LIST_URL,
      );
      dispatch(getFavoriteList())
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.message);
    }
  },
);
export const removeFavorite = createAsyncThunk(
  'favorite/removeFavorite',
  async (payload: object, { rejectWithValue,dispatch }) => {
    try {
      const url = `${FAVORITE_URLS.FAVORITE_LIST_URL}/${payload.productId}`;
      const response = await deleteRequest(payload, url);
       dispatch(getFavoriteList())
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.message);
    }
  },
);
