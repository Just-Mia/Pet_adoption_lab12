import type { Gender, PetSize, PetSort, PetStatus, Species } from './model';

export const SPECIES_LABEL: Record<Species, string> = {
  dog: 'Собаки',
  cat: 'Коти',
  rabbit: 'Кролики',
};

export const SPECIES_SINGULAR: Record<Species, string> = {
  dog: 'Собака',
  cat: 'Кіт',
  rabbit: 'Кролик',
};

export const SPECIES_EMOJI: Record<Species, string> = {
  dog: 'Пес',
  cat: 'Кіт',
  rabbit: 'Тощо',
};

export const SIZE_LABEL: Record<PetSize, string> = {
  small: 'Малий',
  medium: 'Середній',
  large: 'Великий',
};

export const GENDER_LABEL: Record<Gender, string> = {
  male: 'Хлопчик',
  female: 'Дівчинка',
};

export const STATUS_LABEL: Record<PetStatus, string> = {
  available: 'Шукає дім',
  pending: 'Є заявка',
  adopted: 'Усиновлено',
};

export const SORT_LABEL: Record<PetSort, string> = {
  newest: 'Спочатку нові',
  name: 'За іменем (А–Я)',
  'age-asc': 'Спочатку молодші',
  'age-desc': 'Спочатку старші',
};
