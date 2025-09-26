import React from 'react';
import { Menu } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { publicPath } from '@/config/permissions';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const { userRole = 'city' } = useAuth();

  const handleClick = (e: any) => {
    navigate(e.key);
  };

  // 根据图示创建新的菜单项
  const menuItemsCity = [
    {
      key: '/home',
      label: '首页',
    },
  ];
  const menuItemsDistrict = [];
  const menuItemsSchool = [];
  // 班级
  const menuItemsClass = [];

  const menuItemsMap = {
    city: menuItemsCity,
    area: menuItemsDistrict,
    school: menuItemsSchool,
    class: menuItemsClass,
  };
  const selectedKeys = () => {
    const path = window.location.pathname.split('/')[2] || window.location.pathname.split('/')[1];
    console.log(path);
    return [`/${path}`];
  };

  return (
    <Menu
      theme="dark"
      mode="inline"
      onClick={handleClick}
      items={menuItemsMap[userRole]}
      selectable
      selectedKeys={selectedKeys()}
      style={{
        backgroundColor: '#1e2a38',
        paddingLeft: '16px',
      }}
      className="custom-sidebar"
    />
  );
};

export default Sidebar;
