import React, { FC } from 'react';
import { Route, BrowserRouter as Router, Routes, Navigate } from 'react-router-dom';
import { Spin } from 'antd';
import loadable from '@loadable/component';
import AuthRoute from './auth-route';
// import Oauth2Callback from '@/component/oauth2/callback';
import { useAuth } from '@/hooks/useAuth';
import { publicPath } from '@/config/permissions';

const getComponent = (filePath: string) => {
  return loadable(() => import(`@/view/${filePath}`), {
    fallback: (
      <Spin
        style={{ fontSize: 24, position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
      />
    ),
  });
};

const filterRoutes = (routes, roles: string[]) => {
  const filtered = routes.filter(route => route.roles.some(role => roles?.includes(role)) || route.roles.length === 0);
  console.log(filtered, roles);
  return filtered;
};

const routes = [
  {
    path: 'school-infectious-disease-monitoring',
    element: <AuthRoute component={getComponent('city-port/school-infectious-disease-monitoring/index')} />,
    roles: [],
  },
];

const App: FC = () => {
  const { userInfo } = useAuth();
  const role = localStorage.getItem('x-mg-role');
  const routerRoutes = filterRoutes(routes, userInfo?.roles || [role]);
  const token = localStorage.getItem('x-mg-token');
  console.log('role', userInfo?.role, role, routerRoutes);

  return (
    <Router basename={publicPath}>
      <Routes>
        <Route path="/login" element={<AuthRoute component={getComponent('login/index')} isFullPage={false} />} />
        {/* <Route path="/login" element={<AuthRoute component={getComponent('login/index')} isFullPage={false} />} /> */}
        {routerRoutes.map(route => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
        {/* {routerRoutes.length === 0 && <Route path={publicPath} element={<Navigate to="/login" replace />} />} */}
        {(userInfo?.role || role) === 'city' && (
          <Route path="/" element={<Navigate to="school-infectious-disease-monitoring" replace />} />
        )}
        {(userInfo?.role || role) === 'area' && (
          <Route path="/" element={<Navigate to="school-infectious-disease-monitoring" replace />} />
        )}
        {(userInfo?.role || role) === 'school' && (
          <Route path="/" element={<Navigate to="morning-noon-evening-check-management" replace />} />
        )}
        {(userInfo?.role || role) === 'class' && (
          <Route path="/" element={<Navigate to="morning-noon-evening-check-management" replace />} />
        )}
        {token && (
          <Route path="*" element={<AuthRoute component={getComponent('exception/404.tsx')} isFullPage={false} />} />
        )}
      </Routes>
    </Router>
  );
};

export default App;
