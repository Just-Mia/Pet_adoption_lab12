import { z } from 'zod';
import { GENDERS, SIZES, SPECIES } from '../model';

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export const petSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Кличка має містити щонайменше 2 символи.')
    .max(40, 'Кличка має бути не довшою за 40 символів.'),
  species: z.enum(SPECIES, { error: 'Оберіть вид тварини.' }),
  breed: z
    .string()
    .trim()
    .min(1, 'Вкажіть породу (або «Метис»).')
    .max(40, 'Порода має бути не довшою за 40 символів.'),
  ageMonths: z
    .number({ error: 'Вкажіть вік у місяцях.' })
    .int('Вік має бути цілим числом.')
    .min(0, 'Вік не може бути від’ємним.')
    .max(300, 'Вік не може перевищувати 300 місяців.'),
  size: z.enum(SIZES, { error: 'Оберіть розмір.' }),
  gender: z.enum(GENDERS, { error: 'Оберіть стать.' }),
  description: z
    .string()
    .trim()
    .min(10, 'Опишіть тварину щонайменше 10 символами.')
    .max(500, 'Опис має бути не довшим за 500 символів.'),
  imageUrl: z
    .string()
    .trim()
    .refine((value) => value === '' || isHttpUrl(value), 'Вкажіть коректне посилання (https://…).'),
});

export type PetFormInput = z.input<typeof petSchema>;
export type PetFormData = z.output<typeof petSchema>;
