import {AxiosInstance} from 'axios';
import {logger} from '@/logger';

export const setupApiInterceptors = (api: AxiosInstance, apiName: string) => {
  api.interceptors.request.use(
    config => {
      logger.info(
        {method: config.method?.toUpperCase(), url: config.url},
        `[${apiName} Interceptor] Request intercepted`
      );
      return config;
    },
    error => {
      logger.error(
        {error},
        `[${apiName} Interceptor] Request error`
      );
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    response => {
      logger.info(
        {status: response.status, url: response.config.url},
        `[${apiName} Interceptor] Response intercepted`
      );
      return response;
    },
    error => {
      logger.error(
        {status: error.response?.status, url: error.config?.url, error: error.message},
        `[${apiName} Interceptor] Response error`
      );
      return Promise.reject(error);
    }
  );
};
