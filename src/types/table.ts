export type TableAlign = 'left' | 'right' | 'center';

export interface PageQuery {
  search?: string;
  page?: number;
  limit?: number;
}

export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
