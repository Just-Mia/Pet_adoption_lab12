import { isApplicationStatus, isHousingType } from '../model';
import type { Application, NewApplication } from '../model';

export interface ApplicationDto {
  id: string;
  pet_id: string;
  applicant_name: string;
  email: string;
  phone: string;
  housing: string;
  has_experience: boolean;
  message: string;
  status: string;
  created_at: string;
}

export function toApplication(dto: ApplicationDto): Application {
  return {
    id: String(dto.id),
    petId: String(dto.pet_id),
    applicantName: dto.applicant_name,
    email: dto.email,
    phone: dto.phone,
    housing: isHousingType(dto.housing) ? dto.housing : 'other',
    hasExperience: Boolean(dto.has_experience),
    message: dto.message ?? '',
    status: isApplicationStatus(dto.status) ? dto.status : 'pending',
    createdAt: dto.created_at,
  };
}

export function toNewApplicationDto(input: NewApplication): Omit<ApplicationDto, 'id'> {
  return {
    pet_id: input.petId,
    applicant_name: input.applicantName,
    email: input.email.toLowerCase(),
    phone: input.phone,
    housing: input.housing,
    has_experience: input.hasExperience,
    message: input.message,
    status: 'pending',
    created_at: new Date().toISOString(),
  };
}
