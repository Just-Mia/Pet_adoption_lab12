import { queryOptions } from '@tanstack/react-query';
import { applicationRepository } from '../api/applicationRepository';

export const applicationQueries = {
  all: () => ['applications'] as const,

  byEmail: (email: string) =>
    queryOptions({
      queryKey: ['applications', 'by-email', email] as const,
      queryFn: ({ signal }) => applicationRepository.listByEmail(email, signal),
    }),
};
