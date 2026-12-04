import { infiniteQueryOptions, keepPreviousData, queryOptions } from '@tanstack/react-query';
import { PAGE_SIZE } from '../../../shared/config';
import { petRepository } from '../api/petRepository';
import type { PetFilters } from '../model';

export const petQueries = {
  all: () => ['pets'] as const,

  list: (filters: PetFilters) =>
    infiniteQueryOptions({
      queryKey: ['pets', 'list', filters] as const,
      queryFn: ({ pageParam, signal }) =>
        petRepository.list({ ...filters, page: pageParam, limit: PAGE_SIZE, signal }),
      initialPageParam: 1,
      getNextPageParam: (lastPage, allPages) =>
        lastPage.length < PAGE_SIZE ? undefined : allPages.length + 1,
      placeholderData: keepPreviousData,
    }),

  detail: (id: string) =>
    queryOptions({
      queryKey: ['pets', 'detail', id] as const,
      queryFn: ({ signal }) => petRepository.getById(id, signal),
    }),
};
