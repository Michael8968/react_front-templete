import React from 'react';
import ReactDom from 'react-dom';
import zhCN from 'antd/lib/locale/zh_CN';
import { ConfigProvider } from 'antd';
import { Utils } from 'lfun-bg-comp';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
// import { WaterMark } from '@ant-design/pro-components';
import Router from './router';
import { AuthProvider } from './hooks/useAuth';

import 'antd/dist/reset.css';
import './index.less';

dayjs.locale('zh-cn');

const App = () => {
  Utils.updateProps({
    srvUrl: '/dpr-fake-api',
  });
  return (
    <ConfigProvider locale={zhCN}>
      <AuthProvider>
        <Router />
      </AuthProvider>
    </ConfigProvider>
  );
};

ReactDom.render(<App />, document.getElementById('root'));
