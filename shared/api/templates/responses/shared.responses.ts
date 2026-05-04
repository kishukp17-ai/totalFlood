export interface IGridSearchResponse<T> {
  data?: T[];
  draw?: number;
  recordsTotal?: number;
  recordsFiltered?: string;
  query?: string;
  additionalData?: any;
}
