import { useId } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { getErrorMessage } from '../../../shared/api/httpClient';
import { fieldProps } from '../../../shared/lib/fieldProps';
import Button from '../../../shared/ui/Button';
import FormField from '../../../shared/ui/FormField';
import { HOUSING_LABEL, HOUSING_TYPES } from '../model';
import { applicationSchema } from '../schemas/applicationSchema';
import type { ApplicationFormData, ApplicationFormInput } from '../schemas/applicationSchema';
import './ApplicationForm.scss';

interface ApplicationFormProps {
  defaultName: string;
  defaultEmail: string;
  onSubmit: (data: ApplicationFormData) => Promise<void>;
}

function ApplicationForm({ defaultName, defaultEmail, onSubmit }: ApplicationFormProps) {
  const prefix = useId();
  const id = (name: string) => `${prefix}-${name}`;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormInput, unknown, ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      applicantName: defaultName,
      email: defaultEmail,
      phone: '',
      housing: 'apartment',
      hasExperience: false,
      message: '',
      agree: false,
    },
  });

  const submit = handleSubmit(async (data) => {
    try {
      await onSubmit(data);
    } catch (error) {
      setError('root.server', { message: getErrorMessage(error) });
    }
  });

  return (
    <form className="application-form" onSubmit={submit} noValidate aria-busy={isSubmitting}>
      <div className="application-form__row">
        <FormField label="Ваше імʼя" htmlFor={id('name')} error={errors.applicantName?.message}>
          <input
            {...fieldProps(id('name'), errors.applicantName?.message)}
            type="text"
            autoComplete="name"
            {...register('applicantName')}
          />
        </FormField>

        <FormField label="Email" htmlFor={id('email')} error={errors.email?.message}>
          <input
            {...fieldProps(id('email'), errors.email?.message)}
            type="email"
            autoComplete="email"
            {...register('email')}
          />
        </FormField>
      </div>

      <div className="application-form__row">
        <FormField label="Телефон" htmlFor={id('phone')} error={errors.phone?.message}>
          <input
            {...fieldProps(id('phone'), errors.phone?.message)}
            type="tel"
            autoComplete="tel"
            placeholder="+380501234567"
            {...register('phone')}
          />
        </FormField>

        <FormField label="Де ви живете" htmlFor={id('housing')} error={errors.housing?.message}>
          <select {...fieldProps(id('housing'), errors.housing?.message)} {...register('housing')}>
            {HOUSING_TYPES.map((type) => (
              <option key={type} value={type}>
                {HOUSING_LABEL[type]}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <label className="application-form__check">
        <input type="checkbox" {...register('hasExperience')} />
        <span>Раніше вже доглядав(-ла) за тваринами</span>
      </label>

      <FormField label="Розкажіть про себе" htmlFor={id('message')} error={errors.message?.message}>
        <textarea
          {...fieldProps(id('message'), errors.message?.message)}
          rows={4}
          placeholder="Чому хочете взяти цю тварину, хто ще живе вдома…"
          {...register('message')}
        />
      </FormField>

      <div className="application-form__agree">
        <label className="application-form__check">
          <input type="checkbox" aria-invalid={Boolean(errors.agree)} {...register('agree')} />
          <span>Погоджуюсь на обробку моїх даних для розгляду заявки</span>
        </label>
        {errors.agree && <p className="application-form__error">{errors.agree.message}</p>}
      </div>

      {errors.root?.server && (
        <p className="application-form__server-error" role="alert">
          {errors.root.server.message} Натисніть «Надіслати заявку», щоб повторити.
        </p>
      )}

      <div className="application-form__actions">
        <Button type="submit" isLoading={isSubmitting}>
          {isSubmitting ? 'Надсилаємо…' : 'Надіслати заявку'}
        </Button>
      </div>
    </form>
  );
}

export default ApplicationForm;
