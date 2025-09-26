import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'antd';
import { MENU } from '@/constant';
import styles from './index.less';

const { SubMenu } = Menu;

const LMenu: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname.split('/');
  const defaultOpenKey = pathname[1];
  const selectedKey = pathname[2] ? pathname[2] : pathname[1];
  const [openKeys, setOpenKeys] = React.useState([defaultOpenKey]);
  const rootSubmenuKeys = ['home'];
  const onOpenChange = keys => {
    const latestOpenKey = keys.find(key => openKeys.indexOf(key) === -1);
    if (rootSubmenuKeys.indexOf(latestOpenKey) === -1) {
      setOpenKeys(keys);
    } else {
      setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
    }
  };

  const renderMenu = () => {
    const loop = (arr: any[]) => {
      return arr.map(item => {
        if (item.child && item.child.length) {
          return (
            <SubMenu key={item.key} title={item.name}>
              {loop(item.child)}
            </SubMenu>
          );
        }
        return (
          <Menu.Item key={item.key}>
            <Link to={item.url}>{item.name}</Link>
          </Menu.Item>
        );
      });
    };
    return loop(MENU);
  };

  return (
    <Menu
      className={styles.menu}
      mode="inline"
      defaultSelectedKeys={[selectedKey]}
      openKeys={openKeys}
      onOpenChange={onOpenChange}
      style={{
        flex: '1 1 0%',
        overflow: 'hidden auto',
      }}
    >
      {renderMenu()}
    </Menu>
  );
};

export default LMenu;
