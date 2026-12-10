import axios from 'axios';

/** Extracts the API error message from an axios error, falling back to the given text. */
export const getErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? fallback;
  }
  return error instanceof Error ? error.message : fallback;
};

/** Runs an API call and rethrows any failure as an Error with a user-facing message. */
export const request = async <T>(call: () => Promise<T>, fallback: string): Promise<T> => {
  try {
    return await call();
  } catch (error) {
    throw new Error(getErrorMessage(error, fallback), { cause: error });
  }
};
