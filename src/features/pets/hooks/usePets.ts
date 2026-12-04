import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { petQueries } from '../queries/petQueries';
import type { PetFilters } from '../model';

export function usePets(filters: PetFilters) {
  return useInfiniteQuery(petQueries.list(filters));
}

export function usePet(id: string) {
  return useQuery(petQueries.detail(id));
}
