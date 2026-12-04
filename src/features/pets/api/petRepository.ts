import { isNotFound, request } from '../../../shared/api/httpClient';
import type { NewPet, Pet, PetFilters, PetSort, PetStatus } from '../model';
import { toNewPetDto, toPet } from './petDto';
import type { PetDto } from './petDto';

export interface ListPetsParams extends PetFilters {
  page: number;
  limit: number;
  signal?: AbortSignal;
}

const SORT_QUERY: Record<PetSort, { sortBy: string; order: 'asc' | 'desc' }> = {
  newest: { sortBy: 'created_at', order: 'desc' },
  name: { sortBy: 'name', order: 'asc' },
  'age-asc': { sortBy: 'age_months', order: 'asc' },
  'age-desc': { sortBy: 'age_months', order: 'desc' },
};

async function list({ q, species, size, sort, page, limit, signal }: ListPetsParams): Promise<Pet[]> {
  try {
    const dtos = await request<PetDto[]>('/pets', {
      query: {
        page,
        limit,
        search: q.trim() || undefined,
        species: species === 'all' ? undefined : species,
        size: size === 'all' ? undefined : size,
        ...SORT_QUERY[sort],
      },
      signal,
    });

    return dtos.map(toPet);
  } catch (error) {
    if (isNotFound(error)) return [];
    throw error;
  }
}

async function getById(id: string, signal?: AbortSignal): Promise<Pet> {
  const dto = await request<PetDto>(`/pets/${encodeURIComponent(id)}`, { signal });
  return toPet(dto);
}

async function create(pet: NewPet): Promise<Pet> {
  const dto = await request<PetDto>('/pets', {
    method: 'POST',
    body: toNewPetDto(pet, 'available'),
  });
  return toPet(dto);
}

async function setStatus(id: string, status: PetStatus): Promise<Pet> {
  const dto = await request<PetDto>(`/pets/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: { status },
  });
  return toPet(dto);
}

export const petRepository = { list, getById, create, setStatus };
