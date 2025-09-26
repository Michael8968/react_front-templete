// 通用响应类型
export interface ApiResponse<T = any> {
  total: number;
  rows: any[];
  code: string;
  user_message?: string;
  data: T;
}

export interface PaginationResponse<T> {
  page?: number; // 当前页码
  current?: number; // 当前页码
  pageNum?: number; //当前页码
  pageSize?: number; //每页大小
  pages: number; // 总页数
  size: number; // 每页大小
  total: number; // 总记录数
  supervisionProjects?: T[]; // 专项督导项目列表
  expertPersonnelRetrievals?: T[]; // 专家人员列表
  questionnaireProblemDtoList?: T[]; // 问卷题库列表
  supervisionObjectDtos?: T[]; // 督导对象列表
  supervisionProjectFills?: T[]; // 专家端专项督导项目列表
  rows?: T[]; // 数据列表
}
