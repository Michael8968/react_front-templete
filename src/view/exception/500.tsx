import React, { FC } from 'react';
import { Button, Result } from 'antd';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '@/component/page-container';

const App: FC = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/`);
  };

  return (
    <PageContainer header={null}>
      <Result
        status="500"
        title="500"
        subTitle="抱歉，出了一些问题."
        extra={
          <Button type="primary" onClick={handleClick}>
            返回首页
          </Button>
        }
      />
    </PageContainer>
  );
};

export default App;
