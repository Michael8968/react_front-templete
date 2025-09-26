import React, { FC, ReactNode } from 'react';
import { Layout } from 'antd';
import style from './index.less';

export interface PageContainerProps {
  header: ReactNode;
  children: ReactNode;
}

export const PageContainer: FC<PageContainerProps> = props => {
  const { header, children } = props;

  return (
    <Layout className={style.container}>
      {header ? <div className={style.header}>{header}</div> : null}
      <div className={style.content}>{children}</div>
    </Layout>
  );
};
