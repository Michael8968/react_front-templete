import { HttpSrv } from 'lfun-bg-comp';
import { PageParams, PageResult, Result } from '.';

export interface SearchParams {
  user_name: string;
  gande: 'nan' | 'nv';
  id_type: string;
  id_number: string;
  zone: string;
  level: number;
}

export interface Res {
  id: number;
  user_name: string;
  gande: 'nan' | 'nv';
  id_type: string;
  id_number: string;
  zone: string;
  level: number;
}

export const searchList = (params: SearchParams & PageParams): Result<PageResult<Res>> =>
  HttpSrv().get(`/test`, { params });
