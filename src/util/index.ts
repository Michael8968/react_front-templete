import qs from 'qs';
import moment from 'moment';
import { message } from 'antd';
import { PLACEHOLDER } from '@/constant';
import PcaCode from '@/util/pca-code.json';

export const DATE_FORMAT = 'YYYY-MM-DD';
export const formatDate = (date: string, format = DATE_FORMAT): string => {
  if (!date) {
    return PLACEHOLDER;
  }
  return moment(date).format(format);
};

export const getQuery = (key?: string): any => {
  const data = qs.parse(window.location.hash.split('?')[1]);
  return key ? data[key] : data;
};

export const isMobile = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// append token to url
export const appendTokenToUrl = (url: string): string => {
  const token = localStorage.getItem('x-mg-token');
  return url?.includes('&token=') ? url : `${url}&token=${token}`;
};

export const getPcaName = (code: string[]): string[] => {
  if (!code || code.length !== 3) {
    return [];
  }
  const firstCode = code[0];
  const secondCode = code[1];
  const thirdCode = code[2];
  const pcaCode = PcaCode.find(item => item.code === firstCode);
  const pcaCode2 = pcaCode?.children.find(item => item.code === secondCode);
  const pcaCode3 = pcaCode2?.children.find(item => item.code === thirdCode);
  return [pcaCode?.name, pcaCode2?.name, pcaCode3?.name];
};

// 获取项目类别
export const createProjectCategory = (data: any): any[] => {
  const result = [];

  // 创建一个映射，用于存储不同类别的项目
  const categoryMap = new Map();
  // "projectCategoryName": "FLL青少年机器人挑战活动",
  // "projectBigCategoryName": "乐高教育科创活动",
  // "projectTypeName": "科创类",
  // "groups": [
  //     "小学组（四年级以上）",
  //     "初中组",
  //     "高中组"
  // ],
  // projectTypeName -> projectBigCategoryName -> projectCategoryName -> groups

  data.forEach(item => {
    const { projectBigCategoryName, projectTypeName, projectCategoryName, groups, id, projectCategoryId, groupIds } =
      item;

    // 如果大类不存在，则创建一个新的类别
    if (!categoryMap.has(projectTypeName)) {
      categoryMap.set(projectTypeName, {
        value: projectTypeName.toLowerCase().replace(/ /g, '_'),
        label: projectTypeName,
        id,
        children: [],
      });
    }

    const category = categoryMap.get(projectTypeName);

    // 如果项目类型不存在，则创建一个新的类型
    let type = category.children.find(t => t.label === projectBigCategoryName);
    if (!type) {
      type = {
        value: projectBigCategoryName.toLowerCase().replace(/ /g, '_'),
        label: projectBigCategoryName,
        id: projectCategoryId,
        children: [],
      };
      category.children.push(type);
    }

    // 添加具体的项目
    type.children.push({
      value: projectCategoryName.toLowerCase().replace(/ /g, '_'),
      label: projectCategoryName,
      id: projectCategoryId,
      groups,
      children: groups.map((group, index) => ({
        value: group,
        label: group,
        id: groupIds[index],
      })),
    });
  });

  // 将映射转换为数组
  categoryMap.forEach(value => result.push(value));

  return result;
};

// 下载文件工具函数
export const downloadFile = (blob: Blob, filename: string): void => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const isDistrict = (): boolean => {
  return localStorage.getItem('role') === 'area';
};

// 手机号脱敏处理
export const getMaskedPhone = (phone: string): string => {
  if (!phone) return '';
  // 手机号脱敏：显示前3位和后4位，中间用*代替
  if (phone.length >= 7) {
    return `${phone.substring(0, 3)}****${phone.substring(phone.length - 4)}`;
  }
  return phone;
};

// 姓名脱敏处理
export const getMaskedName = (name: string): string => {
  if (!name) return '';
  // 姓名脱敏：显示第一个字符和最后一个字符，其余用*代替
  if (name.length > 2) {
    return `${name.substring(0, 1)}${'*'.repeat(name.length - 2)}${name.substring(name.length - 1)}`;
  }
  // 如果姓名长度等于2，则显示最后一个字符
  if (name.length === 2) {
    return `*${name.substring(name.length - 1)}`;
  }
  return name;
};

export const downloadFileByUrl = (url: string, filename: string): void => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const isValidFileType = (fileName: string, typeList: string[]): boolean => {
  const fileExtension = fileName.split('.').pop().toLowerCase();
  if (!typeList.includes(`.${fileExtension}`)) {
    message.error(`只支持 ${typeList.join('、')}格式的文件！`);
    return false;
  }
  return true;
};
