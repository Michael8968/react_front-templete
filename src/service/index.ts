export interface PageParams {
  page?: number;
  per_page?: number;
}

export interface Result<T> {
  indicator_name: any;
  errorCode?: number;
  data?: T;
  message?: string;
  details?: string;
  success: boolean;
}

export interface PageResult<T> {
  has_next: boolean;
  has_prev: boolean;
  items: Array<T>;
  page: number;
  pages: number;
  per_page: number;
  total: number;
}
