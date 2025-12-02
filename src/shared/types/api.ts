// Shared types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface SortParams {
  sortBy: string;
  order: "asc" | "desc";
}

export interface ErrorResponse {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}
