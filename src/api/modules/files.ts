import axiosOriginal from 'axios';
import axios from '../axios';
import type { ApiResponse } from '../types';

// 文件上传响应接口
export interface FileUploadResponse {
  id: number; // 文件ID
  createdTime: string; // 创建时间
  createdBy: string; // 创建人
  updatedTime: string | null; // 更新时间
  updatedBy: string | null; // 更新人
  isDelete: boolean; // 是否删除
  fileOriginalName: string; // 文件原名
  fileUrl: string; // 文件访问URL
  formatCode: string; // 文件格式
}

export interface UploadModuleResponse {
  file_id: number;
  upload_url: string;
  download_url: string;
}

export const filesApi = {
  // 上传文件（预上传，minio上传组件用）
  uploadModule: async (file: File): Promise<ApiResponse<UploadModuleResponse>> => {
    const res = await axios.post(`/v1/files/minio/uploadModule?real_filename=${file.name}&file_size=${file.size}`);
    // 用Put请求上传 body binary
    const token = localStorage.getItem('x-mg-token');
    const uploadRes = await axiosOriginal.put(res.data.upload_url, file, {
      headers: {
        'Content-Type': 'application/octet-stream',
        Authorization: `Bearer ${token}`,
        Token: token || '',
      },
    });
    console.log('uploadRes', uploadRes);
    return res.data;
  },

  // 上传文件到 MinIO
  uploadToMinio: (file: File): Promise<ApiResponse<FileUploadResponse[]>> => {
    const formData = new FormData();
    formData.append('file', file);

    return axios.post('/v1/files/minio/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // 根据文件ID获取文件信息
  getFileById: (id: number): Promise<ApiResponse<FileUploadResponse>> => {
    return axios.get('/v1/files/minio/getFileById', {
      params: { id },
    });
  },

  // 根据文件ID删除文件
  deleteFiles: (ids: number[]): Promise<ApiResponse<void>> => {
    return axios.delete('/v1/files/minio/delete', {
      params: { ids },
    });
  },

  // 根据文件ID获取文件信息
  getFileByIds: (ids: string): Promise<ApiResponse<FileUploadResponse[]>> => {
    return axios.get(`/v1/files/minio/getFileByIds?id=${ids}`);
  },
};
