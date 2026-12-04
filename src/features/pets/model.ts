export const SPECIES = ['dog', 'cat', 'rabbit'] as const;
export const SIZES = ['small', 'medium', 'large'] as const;
export const GENDERS = ['male', 'female'] as const;
export const PET_STATUSES = ['available', 'pending', 'adopted'] as const;
export const PET_SORTS = ['newest', 'name', 'age-asc', 'age-desc'] as const;

export type Species = (typeof SPECIES)[number];
export type PetSize = (typeof SIZES)[number];
export type Gender = (typeof GENDERS)[number];
export type PetStatus = (typeof PET_STATUSES)[number];
export type PetSort = (typeof PET_SORTS)[number];

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  ageMonths: number;
  size: PetSize;
  gender: Gender;
  description: string;
  imageUrl: string;
  status: PetStatus;
  createdAt: string;
}

export type NewPet = Omit<Pet, 'id' | 'createdAt' | 'status'>;

export interface PetFilters {
  q: string;
  species: Species | 'all';
  size: PetSize | 'all';
  sort: PetSort;
}

export const DEFAULT_FILTERS: PetFilters = {
  q: '',
  species: 'all',
  size: 'all',
  sort: 'newest',
};

function isOneOf<T extends readonly string[]>(list: T, value: unknown): value is T[number] {
  return typeof value === 'string' && (list as readonly string[]).includes(value);
}

export const isSpecies = (value: unknown): value is Species => isOneOf(SPECIES, value);
export const isPetSize = (value: unknown): value is PetSize => isOneOf(SIZES, value);
export const isGender = (value: unknown): value is Gender => isOneOf(GENDERS, value);
export const isPetStatus = (value: unknown): value is PetStatus => isOneOf(PET_STATUSES, value);
export const isPetSort = (value: unknown): value is PetSort => isOneOf(PET_SORTS, value);
