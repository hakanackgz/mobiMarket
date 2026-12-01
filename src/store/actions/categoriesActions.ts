import { createAsyncThunk } from '@reduxjs/toolkit';
import { getRequest } from '../../service/verbs';
import { CATEGORIES_URLS } from '../../service/urls';

export const getCategories = createAsyncThunk(
  'categories/getCategories',
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getRequest(
        params,
        CATEGORIES_URLS.CATEGORIES_URL,
      );
      return response.data.data;
    } catch (error) {
      rejectWithValue(error);
    }
  },
);

export const getSubCategories = createAsyncThunk(
  'categories/getSubCategories',
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getRequest(
        params,
        CATEGORIES_URLS.SUB_CATEGORIES_URL,
      );
      return response.data.data;
    } catch (error) {
      rejectWithValue(error);
    }
  },
);
