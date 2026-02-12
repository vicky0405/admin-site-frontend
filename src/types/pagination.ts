export interface Paging<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  numberOfElements: number;
  totalElements: number;
  totalPages: number;
}

export enum SortDirection {
  ASC = "ASC",
  DESC = "DESC",
}

export enum SortField {
  CREATED_TIME = "created_time",
  UPDATED_TIME = "updated_time",
}

export enum Status {
  PENDING = "PENDING",
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
