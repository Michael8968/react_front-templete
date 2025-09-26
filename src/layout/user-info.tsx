import React, { FC } from 'react';
import { Dropdown, Space, message } from 'antd';
import type { MenuProps } from 'antd';
import { LogoutOutlined, DownOutlined } from '@ant-design/icons';
import { useAuth } from '@/hooks/useAuth';
import { UserIdentityOption } from '@/api/modules/auth';
import { publicPath } from '@/config/permissions';

const UserInfo: FC = () => {
  const { logout, userInfo, userIdentityOptions, switchUserIdentity } = useAuth();

  const handleLogout = async () => {
    try {
      const res = await logout();
      // eslint-disable-next-line no-console
      console.log(res, 'res');
      window.location.href = res;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('登出失败:', error);
    }
  };

  const handleIdentitySwitch = async (identity: UserIdentityOption) => {
    try {
      await switchUserIdentity(identity);
      const role = identity.stage.toLowerCase();
      localStorage.setItem('schoolId', identity.orgCode);
      localStorage.setItem('schoolName', identity.orgName);
      localStorage.setItem('areaCode', identity.areaCode);
      localStorage.setItem('areaNm', identity.areaNm);
      localStorage.setItem('orgCode', identity.orgCode);
      localStorage.setItem('orgName', identity.orgName);
      localStorage.setItem('role', role);
      message.success('切换身份成功');
      if (role === 'city') {
        window.location.href = `${publicPath}school-infectious-disease-monitoring`;
      } else if (role === 'area') {
        window.location.href = `${publicPath}school-infectious-disease-monitoring`;
      } else if (role === 'school') {
        window.location.href = `${publicPath}morning-noon-evening-check-management`;
      } else if (role === 'class') {
        window.location.href = `${publicPath}morning-noon-evening-check-management`;
      }
      // 刷新页面以更新用户信息
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('切换身份失败:', error);
    }
  };

  // 构建身份切换菜单
  const identityMenuItems: MenuProps['items'] =
    userIdentityOptions?.map(option => {
      return {
        key: option.id,
        label: (
          <span
            style={{
              color: option.isCurrent ? '#1890ff' : undefined,
              fontWeight: option.isCurrent ? 'bold' : 'normal',
            }}
          >
            {option.displayName}
            {option.isCurrent && ' (当前)'}
          </span>
        ),
        disabled: option.isCurrent,
        onClick: option.isCurrent ? undefined : () => handleIdentitySwitch(option),
      };
    }) || [];

  const menuItems: any = [
    {
      key: 'identity',
      label: '切换身份',
      children:
        identityMenuItems.length > 0 ? identityMenuItems : [{ key: 'no-identity', label: '暂无身份', disabled: true }],
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: '登出',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <Dropdown
      menu={{ items: menuItems?.filter((item: any) => !item.hidden) }}
      placement="bottomRight"
      trigger={['click']}
    >
      <Space style={{ color: '#B0BEC5', cursor: 'pointer' }}>
        <span>{userInfo?.username}</span>
        <DownOutlined />
      </Space>
    </Dropdown>
  );
};

export default UserInfo;
