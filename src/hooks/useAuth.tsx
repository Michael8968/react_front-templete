import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import axios from 'axios';
import { message } from 'antd';
import { UserRole } from '../config/permissions';
import { authApi, UserIdentityOption } from '@/api/modules/auth';
import { handleError } from '@/api/axios';
import { baseURL } from '@/api/config';

export interface SchoolIdentityDto {
  areaCode: string;
  areaNm: string;
  schoolCode: string;
  schoolNm: string;
  classId: number;
}

interface UserInfo {
  id: string;
  username: string;
  avatar: string;
  role: UserRole;
  roles: string[];
  schoolIdentityDtos: SchoolIdentityDto[];
  currentStages: string[];
  phonenumber: string;
  schoolName: string;
  areaName: string;
}
interface AuthContextType {
  userInfo: UserInfo | null;
  userRole: UserRole;
  isAuthenticated: boolean;
  logout: () => Promise<string>;
  handleCallback: (clientId: string, sysCodeKey: string, code: string, state: string) => Promise<string>;
  getAuthUrl: () => void;
  changeRole: (role: string) => void;
  switchSchoolIdentity: (schoolCode: string, classId: string) => Promise<any>;
  switchUserStage: (stage: string) => Promise<any>;
  switchUserIdentity: (identity: UserIdentityOption) => Promise<any>;
  userIdentityOptions: UserIdentityOption[];
}

// 创建 Context 并提供默认值
export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

// 创建 Provider 组件
export const AuthProvider = ({ children }: AuthProviderProps): JSX.Element => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userIdentityOptions, setUserIdentityOptions] = useState<UserIdentityOption[]>([]);

  // 认证查询
  const getAuthUrl = async () => {
    try {
      const res = await axios.get(`${baseURL}/auth/authUrl?redirect=${encodeURIComponent(window.location.href)}`);
      if (res.data.msg) {
        window.location.href = res.data.msg;
      }
    } catch (error) {
      console.error(error);
    }
  };

  // 认证回调
  const handleCallback = async (clientId: string, sysCodeKey: string, code: string, state: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .get(`${baseURL}/auth_callback?clientId=${clientId}&sysCodeKey=${sysCodeKey}&code=${code}&state=${state}`, {
          headers: {
            'Content-Type': 'application/json',
          },
        })
        .then(res => {
          console.log('handleCallback', JSON.stringify(res.data));
          if (res.data.code === 200 && res.data.data) {
            localStorage.setItem('org_code', clientId);
            processLogin(res.data.data);
            const role = localStorage.getItem('role');
            resolve(role);
          } else {
            message.error(res.data.msg || '认证失败');
            reject(res.data.msg || '认证失败');
          }
        })
        .catch(err => {
          console.error('handleCallback err', err);
          handleError(err);
          reject(err);
        });
    });
  };

  // 获取用户信息
  const getUserInfo = async () => {
    try {
      const res = await authApi.getUserIdentityOptions();
      setUserIdentityOptions(res.data);
    } catch (error) {
      console.error('getUserInfo err', error);
    }
  };

  // 切换学校身份
  const switchSchoolIdentity = async (schoolCode: string, classId: string) => {
    try {
      const res = await authApi.switchSchoolIdentity(schoolCode, classId);
      return res.data;
    } catch (error) {
      console.error('switchSchoolIdentity err', error);
      return null;
    }
  };

  // 切换用户身份
  const switchUserStage = async (stage: string) => {
    try {
      const res = await authApi.switchUserStage(stage);
      return res.data;
    } catch (error) {
      console.error('switchUserStage err', error);
      return null;
    }
  };

  // 切换用户身份（新接口）
  const switchUserIdentity = async (identity: UserIdentityOption) => {
    try {
      const res = await authApi.switchUserIdentity(identity?.id);
      const newUserInfo = {
        ...userInfo,
        schoolName: identity.orgName,
        areaName: identity.areaNm,
        role: identity.stage.toLowerCase() as UserRole,
      };
      setUserInfo(newUserInfo);
      localStorage.setItem('userInfo', JSON.stringify(newUserInfo));
      return res.data;
    } catch (error) {
      console.error('switchUserIdentity err', error);
      return null;
    }
  };

  useEffect(() => {
    // 在组件挂载时检查本地存储中的认证信息
    const storedUser = localStorage.getItem('userInfo');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUserInfo(parsedUser);
        setIsAuthenticated(true);
        getUserInfo();
      } catch (error) {
        localStorage.removeItem('userInfo');
      }
    }
    const urlParams = new URLSearchParams(window.location.search);
    console.log('urlParams', urlParams);
    const code = urlParams.get('code');
    const state = urlParams.get('state');
    if (!localStorage.getItem('x-mg-token') && !code && !state) {
      setTimeout(() => {
        getAuthUrl();
      });
    }
  }, []);

  const processLogin = (data: any) => {
    const {
      user: { userId, userName, nickName, phonenumber, phoneEncrypted },
      finalToken,
      schoolCode,
      schoolNm,
      areaCode,
      areaNm,
      currentStage,
      clientId,
      currentStages,
      schoolIdentityDtos,
    } = data;
    let role = 'school';

    role = currentStage?.toLowerCase();

    localStorage.setItem('x-mg-token', finalToken);
    localStorage.setItem('role', role);
    localStorage.setItem('userId', userId);
    localStorage.setItem('userName', nickName || userName);
    localStorage.setItem('schoolId', schoolCode);
    localStorage.setItem('schoolName', schoolNm);
    localStorage.setItem('areaCode', areaCode);
    localStorage.setItem('areaNm', areaNm);
    localStorage.setItem('clientId', clientId);
    localStorage.setItem('currentStages', JSON.stringify(currentStages?.map((item: any) => item.toLowerCase())));
    localStorage.setItem('schoolIdentityDtos', JSON.stringify(schoolIdentityDtos));
    localStorage.setItem('phonenumber', phonenumber);
    localStorage.setItem('phoneEncrypted', phoneEncrypted);

    const userData = {
      id: userId,
      username: nickName || userName,
      avatar: '',
      role: role as UserRole,
      roles: [role],
      schoolIdentityDtos,
      currentStages: currentStages?.map((item: any) => item.toLowerCase()),
      phonenumber,
      schoolName: schoolNm,
      areaName: areaNm,
    };

    // 保存用户信息到本地存储
    localStorage.setItem('userInfo', JSON.stringify(userData));
    setUserInfo(userData);
    setIsAuthenticated(true);
    getUserInfo();
  };

  const logout = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      authApi
        .logout()
        .then(res => {
          resolve(res.data);
        })
        .catch(err => {
          reject(err);
        })
        .finally(() => {
          localStorage.clear();
          setUserInfo(null);
          setIsAuthenticated(false);
        });
    });
  };

  const changeRole = (role: string) => {
    localStorage.setItem('role', role);
    setUserInfo({ ...userInfo, role: role as UserRole });
    localStorage.setItem('userInfo', JSON.stringify({ ...userInfo, role: role as UserRole }));
  };

  return (
    <AuthContext.Provider
      value={{
        userInfo,
        userRole: userInfo?.role ?? 'city',
        isAuthenticated,
        logout,
        handleCallback,
        getAuthUrl,
        changeRole,
        switchSchoolIdentity,
        switchUserStage,
        switchUserIdentity,
        userIdentityOptions,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 创建 hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context as AuthContextType;
};
