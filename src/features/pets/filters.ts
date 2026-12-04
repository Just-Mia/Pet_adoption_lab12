import { DEFAULT_FILTERS, isPetSize, isPetSort, isSpecies } from './model';
import type { PetFilters } from './model';

export function parsePetFilters(params: URLSearchParams): PetFilters {
  const species = params.get('species');
  const size = params.get('size');
  const sort = params.get('sort');

  return {
    q: params.get('q')?.trim() ?? DEFAULT_FILTERS.q,
    species: isSpecies(species) ? species : DEFAULT_FILTERS.species,
    size: isPetSize(size) ? size : DEFAULT_FILTERS.size,
    sort: isPetSort(sort) ? sort : DEFAULT_FILTERS.sort,
  };
}

export function applyPetFilters(current: URLSearchParams, patch: Partial<PetFilters>): URLSearchParams {
  const next = new URLSearchParams(current);

  for (const [key, value] of Object.entries(patch) as [keyof PetFilters, string][]) {
    if (value === DEFAULT_FILTERS[key]) next.delete(key);
    else next.set(key, value);
  }

  return next;
}

export function hasActiveFilters(filters: PetFilters): boolean {
  return (
    filters.q !== DEFAULT_FILTERS.q ||
    filters.species !== DEFAULT_FILTERS.species ||
    filters.size !== DEFAULT_FILTERS.size
  );
}
