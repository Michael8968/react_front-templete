const isDev = process.env.NODE_ENV === 'development';

export const serverUrl = {
  开发: 'https://one-yw-dev.f123.pub/dpr-fake-api',
  测试: 'https://one-yw-test.f123.pub/dpr-fake-api',
  杨森: 'http://localhost:8012/dpr-fake-api',
  海师: 'http://172.16.0.54:8080/dpr-fake-api',
  东生: 'http://172.16.0.54:8080/dpr-fake-api',
  志鹏: 'http://192.168.1.144:8080/dpr-fake-api',
  孙健: 'http://172.16.0.41:8080/dpr-fake-api',
  王浩: 'http://172.16.0.55:8012/dpr-fake-api',
  义普: 'http://172.16.0.58:8080/dpr-fake-api',
};
// 测试环境和生存环境，无须变更

export const baseURL = isDev ? serverUrl.测试 : `${window.location.origin}/dpr-fake-api`;
