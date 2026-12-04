import { QueryClient } from '@tanstack/react-query';
import { isClientError } from '../shared/api/httpClient';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => failureCount < 2 && !isClientError(error),
    },
    mutations: {
      retry: false,
    },
  },
});
