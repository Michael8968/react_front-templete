import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BasicLayout from '@/layout/basic-layout';
import { isMobile } from '@/util/index';

const AuthRoute: React.FC<{
  component: any;
  isFullPage?: boolean;
  [propName: string]: any;
}> = props => {
  const { component: Component, isFullPage = true, ...other } = props;
  const navigate = useNavigate();

  useEffect(() => {
    // 从 localStorage 获取 token
    const token = localStorage.getItem('x-mg-token');

    // 如果没有 token 且当前路径不是登录页，则重定向到登录页
    if (!token && !window.location.pathname?.includes('/login') && !isMobile()) {
      // 登录后重定向到当前页面
      // navigate(`/login`, {
      //   replace: true,
      //   state: { from: window.location.pathname },
      // });
    }
  }, [navigate]);

  return isFullPage ? (
    <BasicLayout>
      <Component {...other} />
    </BasicLayout>
  ) : (
    <Component {...other} />
  );
};

AuthRoute.defaultProps = {
  isFullPage: true,
};

export default AuthRoute;
