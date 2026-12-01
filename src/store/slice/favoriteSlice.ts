import { createSlice } from '@reduxjs/toolkit';
import {
  addFavorite,
  getFavoriteList,
  removeFavorite,
} from '../actions/favoriteActions';
import { FavoriteState } from '../../model/data/favoriteState';

const initialState: FavoriteState = {
  favoriteList: [],
  pending: false,
  errorMessage: null,
  favoritePending: false,
  modal: {
    visible: false,
    title: '',
    description: '',
    primaryTitle: '',
    secondaryTitle: '',
    status: 'info',
  },
};

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {
    openModal: state => {
      state.modal = {
        visible: true,
        title: 'Giriş Yap',
        description: 'Giriş yapılmdan favorilere ürün eklenemez',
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
    resetFavorite: state => {
      (state.favoriteList = []),
        (state.pending = false),
        (state.errorMessage = null),
        (state.favoritePending = false);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getFavoriteList.pending, (state, action) => {
        state.pending = true;
      })
      .addCase(getFavoriteList.fulfilled, (state, action) => {
        (state.pending = false), (state.favoriteList = action.payload);
      })
      .addCase(getFavoriteList.rejected, (state, action) => {
        (state.pending = false), (state.errorMessage = action.error);
      })
      .addCase(addFavorite.pending, (state, action) => {
        state.favoritePending = true;
      })
      .addCase(addFavorite.fulfilled, (state, action) => {
        state.favoritePending = false;
      })
      .addCase(addFavorite.rejected, (state, action) => {
        state.favoritePending = false;
      })
      .addCase(removeFavorite.pending, (state, action) => {
        state.favoritePending = true;
      })
      .addCase(removeFavorite.fulfilled, (state, action) => {
        state.favoritePending = false;
      })
      .addCase(removeFavorite.rejected, (state, action) => {
        state.favoritePending = false;
      });
  },
});
export const { openModal, closeModal,resetFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;
