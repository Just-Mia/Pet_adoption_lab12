export const HOUSING_TYPES = ['apartment', 'house', 'other'] as const;
export const APPLICATION_STATUSES = ['pending', 'approved', 'rejected'] as const;

export type HousingType = (typeof HOUSING_TYPES)[number];
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface Application {
  id: string;
  petId: string;
  applicantName: string;
  email: string;
  phone: string;
  housing: HousingType;
  hasExperience: boolean;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
}

export type NewApplication = Omit<Application, 'id' | 'status' | 'createdAt'>;

function isOneOf<T extends readonly string[]>(list: T, value: unknown): value is T[number] {
  return typeof value === 'string' && (list as readonly string[]).includes(value);
}

export const isHousingType = (value: unknown): value is HousingType => isOneOf(HOUSING_TYPES, value);
export const isApplicationStatus = (value: unknown): value is ApplicationStatus =>
  isOneOf(APPLICATION_STATUSES, value);

export const HOUSING_LABEL: Record<HousingType, string> = {
  apartment: 'Квартира',
  house: 'Приватний будинок',
  other: 'Інше',
};

export const APPLICATION_STATUS_LABEL: Record<ApplicationStatus, string> = {
  pending: 'На розгляді',
  approved: 'Схвалено',
  rejected: 'Відхилено',
};
