type SuccessApiResponse<T> = {
  success: true;
  data: T;
};

type ErrorApiResponse = {
  success: false;
  error: string;
};

export type ApiResponse<T> = SuccessApiResponse<T> | ErrorApiResponse;
