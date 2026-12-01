import { createSlice } from '@reduxjs/toolkit';
import { getCategories, getSubCategories } from '../actions/categoriesActions';

const initialState = {
  categories: [],
  subCategories: [],
  pending: false,
  error: null,
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getCategories.pending, (state, action) => {
        state.pending = true;
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        (state.categories = action.payload), (state.pending = false);
      })
      .addCase(getCategories.rejected, (state, action) => {
        (state.pending = false), (state.error = action.error);
      })
      .addCase(getSubCategories.pending, (state, action) => {
        state.pending = true;
      })
      .addCase(getSubCategories.fulfilled, (state, action) => {
        (state.subCategories = action.payload), (state.pending = false);
      })
      .addCase(getSubCategories.rejected, (state, action) => {
        (state.pending = false), (state.error = action.error);
      });
  },
});

export default categoriesSlice.reducer;
