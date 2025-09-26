import { HttpSrv } from 'lfun-bg-comp';
import type { AxiosRequestConfig } from 'axios';
import { message } from 'antd';
import { baseURL } from './config';
import { publicPath } from '@/config/permissions';

export const handleError = (error: any) => {
  console.error('error', error);
  switch (error?.response?.data?.code) {
    case 401:
      localStorage.clear();
      if (error.response.data.data) {
        // window.location.href = error.response.data.data;
        window.location.href = `${publicPath}login`;
      } else {
        window.location.href = `${publicPath}login`;
      }
      break;
    default:
      break;
  }
};

const headers = {
  Authorization: `Bearer ${localStorage.getItem('x-mg-token')}`,
  'client-id': localStorage.getItem('clientId') || '',
  org_code: 'teacher',
  'csys-code': 'dpr-fake',
};
const httpInstance = {
  post: (url: string, data?: unknown, config?: AxiosRequestConfig): Promise<any> => {
    const token = localStorage.getItem('x-mg-token');
    if (token) {
      config = { ...config, headers };
    }
    return new Promise((resolve, reject) => {
      HttpSrv()
        .post(baseURL + url, data, config)
        .then(response => {
          if (response?.data?.code === 200) {
            resolve(response?.data);
          } else {
            message.error(response?.data?.msg || '获取数据失败');
            handleError({ response });
            reject(response?.data);
          }
        })
        .catch(error => {
          handleError(error);
          reject(error);
        });
    });
  },
  get: (url: string, params?: any, config?: AxiosRequestConfig): Promise<any> => {
    const token = localStorage.getItem('x-mg-token');
    if (token) {
      config = { ...config, headers };
    }
    let fullUrl = baseURL + url;
    if (params?.params) {
      fullUrl += '?';
      Object.keys(params.params).forEach(key => {
        if (params.params[key] !== undefined && params.params[key] !== null) {
          fullUrl += `${key}=${params.params[key]}&`;
        }
      });
    }
    fullUrl += `#${Date.now()}`; // 防止缓存
    return new Promise((resolve, reject) => {
      HttpSrv()
        .get(fullUrl, { ...config })
        .then(response => {
          if (response?.data?.code === 200) {
            resolve(response?.data);
          } else {
            message.error(response?.data?.msg || '获取数据失败');
            handleError({ response });
            reject(response?.data);
          }
        })
        .catch(error => {
          handleError(error);
          reject(error);
        });
    });
  },
  put: (url: string, data?: unknown, config?: AxiosRequestConfig): Promise<any> => {
    const token = localStorage.getItem('x-mg-token');
    if (token) {
      config = { ...config, headers };
    }
    return new Promise((resolve, reject) => {
      HttpSrv()
        .put(baseURL + url, data, config)
        .then(response => {
          if (response?.data?.code === 200) {
            resolve(response?.data);
          } else {
            message.error(response?.data?.msg || '操作失败');
            handleError({ response });
            reject(response?.data);
          }
        })
        .catch(error => {
          handleError(error);
          reject(error);
        });
    });
  },
  delete: (url: string, config?: AxiosRequestConfig): Promise<any> => {
    const token = localStorage.getItem('x-mg-token');
    if (token) {
      config = { ...config, headers };
    }
    return new Promise((resolve, reject) => {
      HttpSrv()
        .delete(baseURL + url, { ...config })
        .then(response => {
          if (response?.data?.code === 200) {
            resolve(response?.data);
          } else {
            message.error(response?.data?.msg || '操作失败');
            handleError({ response });
            reject(response?.data);
          }
        })
        .catch(error => {
          handleError(error);
          reject(error);
        });
    });
  },
};

export default httpInstance;
