import { createAsyncThunk } from '@reduxjs/toolkit';
import { postRequest } from '../../service/verbs';
import { AUTH_URLS } from '../../service/urls';
import AsyncStorage from '@react-native-async-storage/async-storage';
const storeData = async (token,user) => {
  try {
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('userData', JSON.stringify(user));
  } catch (e) {
    console.log(e)
    // saving error
  }
};
export const userSigUp = createAsyncThunk(
  'auth/userSignUp',
  async (payload: object, { rejectWithValue }) => {
    try {
      const response = await postRequest(payload, AUTH_URLS.SIGNUP_URL);
      if (response.status == 201) {
        const modal = {
          visible: true,
          title: 'Kayıt İşlemi Başarılı',
          description:
            'Başarılı bir şekilde kaydınız oluşturulmuştur.Lütfen giriş yaparak devam ediniz.',
          primaryTitle: 'Giriş Yap',
          secondaryTitle: 'Kapat',
          status: 'success',
        };
        return { modal: modal };
      }
    } catch (error) {
      if (error.response.status == 409) {
        const modal = {
          visible: true,
          title: 'Kayıt İşlemi Başarısız',
          description: 'Bu hesap daha önce kaydedildi.',
          primaryTitle: 'Tekrar Dene',
          secondaryTitle: 'Kapat',
          status: 'error',
        };
        return rejectWithValue({modal:modal});
      }
      else if(error.response.status == 400)
      {
        const modal = {
          visible: true,
          title: 'Kayıt İşlemi Başarısız',
          description: 'Lütfen verilirizi kontrol edip tekrar deneyiniz',
          primaryTitle: 'Tekrar Dene',
          secondaryTitle: 'Kapat',
          status: 'error',
        };
        return rejectWithValue({modal:modal});
      }
      else {
            const modal = {
          visible: true,
          title: 'Kayıt İşlemi Başarısız',
          description: 'Lütfen daha sonra tekrar deneyiniz',
          primaryTitle: 'Tekrar Dene',
          secondaryTitle: 'Kapat',
          status: 'error',
        };
        return rejectWithValue({modal:modal});
      }
    }
  },
);
export const userSignIn = createAsyncThunk(
  'auth/userSignIn',
  async (payload: object, { rejectWithValue }) => {
    try {
      const response = await postRequest(payload, AUTH_URLS.SIGNIN_URL);
      storeData(response.data.token,response.data.user)
      return response.data;
    } catch (error) {
     if (error.response.status == 401) {
        const modal = {
          visible: true,
          title: 'Giriş Başarısız',
          description: 'Şifre ve email adresi yanlış',
          primaryTitle: 'Tekrar Dene',
          secondaryTitle: 'Kapat',
          status: 'error',
        };
        return rejectWithValue({modal:modal});
    }
    }
  },
);
