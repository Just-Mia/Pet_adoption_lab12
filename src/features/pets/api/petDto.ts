import { isGender, isPetSize, isPetStatus, isSpecies } from '../model';
import type { NewPet, Pet, PetStatus } from '../model';

export interface PetDto {
  id: string;
  name: string;
  species: string;
  breed: string;
  age_months: number;
  size: string;
  gender: string;
  description: string;
  image_url: string;
  status: string;
  created_at: string;
}

export function toPet(dto: PetDto): Pet {
  return {
    id: String(dto.id),
    name: dto.name,
    species: isSpecies(dto.species) ? dto.species : 'dog',
    breed: dto.breed,
    ageMonths: Number(dto.age_months) || 0,
    size: isPetSize(dto.size) ? dto.size : 'medium',
    gender: isGender(dto.gender) ? dto.gender : 'male',
    description: dto.description ?? '',
    imageUrl: dto.image_url ?? '',
    status: isPetStatus(dto.status) ? dto.status : 'available',
    createdAt: dto.created_at,
  };
}

export function toNewPetDto(pet: NewPet, status: PetStatus): Omit<PetDto, 'id'> {
  return {
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    age_months: pet.ageMonths,
    size: pet.size,
    gender: pet.gender,
    description: pet.description,
    image_url: pet.imageUrl,
    status,
    created_at: new Date().toISOString(),
  };
}
