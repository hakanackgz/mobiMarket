import { AxiosResponse } from 'axios';
import Client from './instance';

export async function getRequest(params: object={}, URL: string) {
  const response: AxiosResponse = await Client.get(URL, {params:params});
  return response;
}

export async function postRequest(payload: object, URL: string) {
  const response: AxiosResponse = await Client.post(URL, payload);
  return response;
}
export async function putRequest(payload: object, URL: string) {
  const response: AxiosResponse = await Client.put(URL, payload);
  return response;
}
export async function patchRequest(payload: object, URL: string) {
  const response: AxiosResponse = await Client.patch(URL, payload);
  return response;
}

export async function deleteRequest(payload: object, URL: string) {
  const response: AxiosResponse = await Client.delete(URL, payload);
  return response;
}
