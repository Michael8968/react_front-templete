import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import { WarningOutlined } from '@ant-design/icons';
import styles from './index.module.css';
import { useAuth } from '../../hooks/useAuth';
import { UserRole, publicPath } from '@/config/permissions';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get('code');
  const state = urlParams.get('state');
  const clientId = urlParams.get('clientId');
  const sysCodeKey = urlParams.get('sysCodeKey');
  const refer_uri = decodeURIComponent(urlParams.get('refer_uri') || '');
  const { handleCallback, getAuthUrl, logout } = useAuth();
  const [hasRelogin, setHasRelogin] = useState(false);

  console.log('refer_uri', refer_uri, code, state);

  const redirect = (role: UserRole) => {
    if (role === 'city') {
      window.location.href = `${publicPath}school-infectious-disease-monitoring`;
    } else if (role === 'area') {
      window.location.href = `${publicPath}school-infectious-disease-monitoring`;
    } else if (role === 'school') {
      window.location.href = `${publicPath}morning-noon-evening-check-management`;
    } else if (role === 'class') {
      window.location.href = `${publicPath}morning-noon-evening-check-management`;
    } else {
      navigate(`/`);
    }
  };

  const callback = async (clientId: string, sysCodeKey: string, code: string, state: string) => {
    try {
      const role = await handleCallback(clientId, sysCodeKey, code, state);
      redirect(role as UserRole);
    } catch (error) {
      console.error(error);
      setHasRelogin(true);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('x-mg-token');
    const role = localStorage.getItem('role');
    if (token && role) {
      redirect(role as UserRole);
      return;
    }
    if (code && state && clientId && sysCodeKey) {
      callback(clientId, sysCodeKey, code, state);
    } else {
      getAuthUrl();
    }
  }, []);

  const renderSsoLogin = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          backgroundColor: '#f5f5f5',
          padding: '20px',
          width: '100%',
          height: '100vh',
        }}
      >
        <div
          style={{
            fontSize: '80px',
            color: '#ff4d4f',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <WarningOutlined />
        </div>
        <div
          style={{
            fontSize: '16px',
            color: '#000',
            textAlign: 'center',
            lineHeight: '1.5',
            marginBottom: '20px',
          }}
        >
          没有访问该系统的权限, 请联系管理员添加访问权限
        </div>
      </div>
    );
  };

  return (
    <div className={styles.loginContainer}>
      {code && state && !hasRelogin ? <></> : hasRelogin ? renderSsoLogin() : <div>Loading...</div>}
    </div>
  );
};

export default Login;
