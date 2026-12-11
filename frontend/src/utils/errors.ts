import axios from 'axios';

export const getErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? fallback;
  }
  return error instanceof Error ? error.message : fallback;
};

export const request = async <T>(call: () => Promise<T>, fallback: string): Promise<T> => {
  try {
    return await call();
  } catch (error) {
    throw new Error(getErrorMessage(error, fallback), { cause: error });
  }
};
