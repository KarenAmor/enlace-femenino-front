import axios from 'axios';
import {setupApiInterceptors} from './interceptorHelper';

const ExternalAPI = axios.create({
  baseURL: process.env.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

setupApiInterceptors(ExternalAPI, 'ExternalAPI');

export {ExternalAPI};
