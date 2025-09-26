import axios from '../axios';
import type { ApiResponse } from '../types';

export interface LoginResult {
  tableType: string;
  tokenValue: string;
  tokenName: string;
  identity: string;
  userId: number;
  teacherCode: string;
  userName: string;
}

export const authApi = {
  // 登出
  logout: (): Promise<ApiResponse> => {
    return axios.get('/logout');
  },

  // 获取用户信息
  getInfo: (): Promise<ApiResponse> => {
    return axios.get('/getInfo');
  },

  // 切换学校身份
  switchSchoolIdentity: (schoolCode: string, classId: string): Promise<ApiResponse> => {
    return axios.post(`/switchSchoolIdentity?schoolCode=${schoolCode}&classId=${classId}`);
  },

  // 切换用户身份
  switchUserStage: (stage: string): Promise<ApiResponse> => {
    return axios.post(`/switchUserStage?stage=${stage}`);
  },

  // 获取用户身份选项
  getUserIdentityOptions: (): Promise<ApiResponse<UserIdentityOption[]>> => {
    return axios.get(`/getUserIdentityOptions`);
  },

  // 切换用户身份
  switchUserIdentity: (identityId: string): Promise<ApiResponse> => {
    return axios.post(`/switchUserIdentity?identityId=${identityId}`);
  },
};

export interface UserIdentityOption {
  id: string;
  displayName: string;
  stage: string;
  stageName: string;
  areaCode: string;
  areaNm: string;
  orgCode: string;
  orgName: string;
  isCurrent: boolean;
}
