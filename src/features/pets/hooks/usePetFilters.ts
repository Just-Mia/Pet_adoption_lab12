import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { applyPetFilters, parsePetFilters } from '../filters';
import type { PetFilters } from '../model';

export function usePetFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parsePetFilters(searchParams);

  const setFilters = useCallback(
    (patch: Partial<PetFilters>, options?: { replace?: boolean }) => {
      setSearchParams((current) => applyPetFilters(current, patch), options);
    },
    [setSearchParams],
  );

  return { filters, setFilters };
}
