import axios from 'axios';
import { BASE_URLS } from './urls';
import AsyncStorage from '@react-native-async-storage/async-storage';
const Client = axios.create();
Client.defaults.baseURL = BASE_URLS.BASE_URL;
Client.interceptors.request.use(
  async function (config) {
    const token = await AsyncStorage.getItem('token');
    config.headers.token = token;
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

Client.interceptors.response.use(
  response => response,
  error => {
    return Promise.reject(error);
  },
);
export default Client;
