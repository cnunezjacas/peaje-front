import { isAxiosError } from 'axios';
import { api } from 'src/boot/axios';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiError {
  message: string;
  status: number | null;
  data: unknown;
  original: unknown;
}

export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
}

export interface ApiRequestConfig<P = unknown> {
  method?: HttpMethod;
  url: string;
  payload?: P;
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
}

function toApiError(error: unknown): ApiError {
  if (isAxiosError(error)) {
    return {
      message: error.message,
      status: error.response?.status ?? null,
      data: error.response?.data ?? null,
      original: error,
    };
  }

  if (error instanceof Error) {
    return { message: error.message, status: null, data: null, original: error };
  }

  return { message: String(error), status: null, data: null, original: error };
}

async function execute<T, P>(
  config: ApiRequestConfig<P>,
  errorLabel: string,
): Promise<ApiResponse<T>> {
  try {
    const response = await api.request<T>({
      method: config.method ?? 'GET',
      url: config.url,
      data: config.payload,
      params: config.params,
      headers: config.headers,
    });
    return { data: response.data, error: null };
  } catch (error) {
    console.error(`${errorLabel}:`, error);
    return { data: null, error: toApiError(error) };
  }
}

export function useApi() {
  const request = <T = unknown, P = unknown>(config: ApiRequestConfig<P>) =>
    execute<T, P>(config, `Error ${config.method ?? 'GET'} ${config.url}`);

  const fetchData = <T = unknown>(
    endpoint: string,
    params?: Record<string, unknown>,
    headers?: Record<string, string>,
  ) => execute<T, never>({ method: 'GET', url: endpoint, params, headers }, 'Error fetching data');

  const postData = <T = unknown, P = unknown>(endpoint: string, payload?: P) =>
    execute<T, P>({ method: 'POST', url: endpoint, payload }, 'Error posting data');

  const putData = <T = unknown, P = unknown>(endpoint: string, payload?: P) =>
    execute<T, P>({ method: 'PUT', url: endpoint, payload }, 'Error updating data');

  const patchData = <T = unknown, P = unknown>(endpoint: string, payload?: P) =>
    execute<T, P>({ method: 'PATCH', url: endpoint, payload }, 'Error updating data');

  const deleteData = <T = unknown>(endpoint: string) =>
    execute<T, never>({ method: 'DELETE', url: endpoint }, 'Error deleting data');

  return { request, fetchData, postData, putData, patchData, deleteData };
}
