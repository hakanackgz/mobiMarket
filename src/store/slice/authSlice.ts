import { createSlice } from '@reduxjs/toolkit';
import { userSignIn, userSigUp } from '../actions/authActions';

const initialState = {
  user: null,
  isLogin: false,
  signUpPending: false,
  signInPending: false,
  signUpErrorMessage: '',
  signInErrorMessage: '',
  modal: {
    visible: false,
    title: '',
    description: '',
    primaryTitle: '',
    secondaryTitle: '',
    status: 'info',
  },
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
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
    openModalForLogOut: state => {
      state.modal = {
        visible: true,
        title: 'Çıkış Yap ?',
        description:
          'Çıkış Yapılacak Bu İşlemi Yapmak İstediğinize Emin misin?',
        primaryTitle: 'Çıkış Yap',
        secondaryTitle: 'Vazgeç',
        status: 'info',
      };
    },
    checkUser: (state, action) => {
      (state.isLogin = true), (state.user = action.payload);
    },
    logOut: (state) => {
      (state.isLogin = false),
        (state.user = null),
        (state.modal = {
          visible: false,
          title: '',
          description: '',
          primaryTitle: '',
          secondaryTitle: '',
          status: 'info',
        });
    },
  },
  extraReducers(builder) {
    builder
      .addCase(userSigUp.pending, state => {
        state.signUpPending = true;
      })
      .addCase(userSigUp.fulfilled, (state, action) => {
        console.log(action);
        state.signUpPending = false;
        state.modal = action.payload?.modal;
      })
      .addCase(userSigUp.rejected, (state, action) => {
        (state.signUpPending = false), (state.modal = action.payload.modal);
      })
      .addCase(userSignIn.pending, state => {
        state.signInPending = true;
      })
      .addCase(userSignIn.fulfilled, (state, action) => {
        state.signInPending = false;
        state.isLogin = true;
        state.user = action.payload.user;
      })
      .addCase(userSignIn.rejected, (state, action) => {
        (state.signInPending = false), (state.modal = action.payload.modal);
      });
  },
});
export const { closeModal, checkUser, logOut, openModalForLogOut } =
  authSlice.actions;
export default authSlice.reducer;
