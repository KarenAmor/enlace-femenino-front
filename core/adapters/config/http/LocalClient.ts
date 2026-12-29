import axios from 'axios';
import {setupApiInterceptors} from './interceptorHelper';

const getBaseURL = () => {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_BASE_URL;
  }
  return '/api';
};

const LocalAPI = axios.create({
  baseURL: getBaseURL(),
  headers: {
    'Content-Type': 'application/json',
  },
});

setupApiInterceptors(LocalAPI, 'LocalAPI');

export {LocalAPI};
