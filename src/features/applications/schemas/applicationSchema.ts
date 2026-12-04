import { z } from 'zod';
import { HOUSING_TYPES } from '../model';

export const applicationSchema = z.object({
  applicantName: z
    .string()
    .trim()
    .min(2, 'Вкажіть імʼя (щонайменше 2 символи).')
    .max(60, 'Імʼя має бути не довшим за 60 символів.'),
  email: z.string().trim().min(1, 'Вкажіть email.').pipe(z.email('Вкажіть коректний email.')),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{9,18}$/, 'Вкажіть коректний номер телефону, наприклад +380501234567.'),
  housing: z.enum(HOUSING_TYPES, { error: 'Оберіть тип житла.' }),
  hasExperience: z.boolean(),
  message: z
    .string()
    .trim()
    .min(10, 'Розкажіть про себе щонайменше 10 символами.')
    .max(500, 'Повідомлення має бути не довшим за 500 символів.'),
  agree: z.boolean().refine((value) => value, 'Потрібна згода на обробку даних.'),
});

export type ApplicationFormInput = z.input<typeof applicationSchema>;
export type ApplicationFormData = z.output<typeof applicationSchema>;
