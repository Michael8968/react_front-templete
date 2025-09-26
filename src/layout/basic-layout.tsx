import React, { FC, ReactNode } from 'react';
import { Layout } from 'antd';
import ErrorBoundary from '@/component/error-boundary';
import styles from './index.less';
import Sidebar from '../component/sidebar';
import UserInfo from './user-info';
import { useAuth } from '@/hooks/useAuth';

const { Header, Sider } = Layout;

const BasicLayout: FC<{ children: ReactNode }> = props => {
  const { children } = props;
  const { userInfo } = useAuth();
  console.log(userInfo, 'userInfo');

  const schoolName = localStorage.getItem('schoolName');
  const areaName = localStorage.getItem('areaNm');

  const getSchoolName = () => {
    if (schoolName) return schoolName;
    if (areaName) return `${areaName}教育局`;
    return '';
  };

  return (
    <Layout className={styles.container}>
      <Header className={styles.header}>
        <div className={styles.title}>
          <span> 传染病防控管理</span>
          <span className={styles.schoolName}>{getSchoolName()}</span>
        </div>
        <UserInfo />
      </Header>
      <Layout>
        <Sider width={230} className={styles.sider}>
          <Sidebar />
        </Sider>
        {/* TODO 这个 ErrorBoundary */}
        <ErrorBoundary>{children}</ErrorBoundary>
      </Layout>
    </Layout>
  );
};

export default BasicLayout;
