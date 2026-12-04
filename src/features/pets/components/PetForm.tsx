import { useId } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { getErrorMessage } from '../../../shared/api/httpClient';
import { fieldProps } from '../../../shared/lib/fieldProps';
import Button from '../../../shared/ui/Button';
import FormField from '../../../shared/ui/FormField';
import { GENDER_LABEL, SIZE_LABEL, SPECIES_SINGULAR } from '../labels';
import { GENDERS, SIZES, SPECIES } from '../model';
import { petSchema } from '../schemas/petSchema';
import type { PetFormData, PetFormInput } from '../schemas/petSchema';
import './PetForm.scss';

interface PetFormProps {
  onSubmit: (data: PetFormData) => Promise<void>;
  onCancel: () => void;
}

function PetForm({ onSubmit, onCancel }: PetFormProps) {
  const prefix = useId();
  const id = (name: string) => `${prefix}-${name}`;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PetFormInput, unknown, PetFormData>({
    resolver: zodResolver(petSchema),
    defaultValues: {
      name: '',
      species: 'dog',
      breed: '',
      size: 'medium',
      gender: 'male',
      description: '',
      imageUrl: '',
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
    <form className="pet-form" onSubmit={submit} noValidate aria-busy={isSubmitting}>
      <FormField label="Кличка" htmlFor={id('name')} error={errors.name?.message}>
        <input {...fieldProps(id('name'), errors.name?.message)} type="text" {...register('name')} />
      </FormField>

      <div className="pet-form__row">
        <FormField label="Вид" htmlFor={id('species')} error={errors.species?.message}>
          <select {...fieldProps(id('species'), errors.species?.message)} {...register('species')}>
            {SPECIES.map((species) => (
              <option key={species} value={species}>
                {SPECIES_SINGULAR[species]}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Порода" htmlFor={id('breed')} error={errors.breed?.message}>
          <input {...fieldProps(id('breed'), errors.breed?.message)} type="text" {...register('breed')} />
        </FormField>
      </div>

      <div className="pet-form__row">
        <FormField label="Вік (місяців)" htmlFor={id('age')} error={errors.ageMonths?.message}>
          <input
            {...fieldProps(id('age'), errors.ageMonths?.message)}
            type="number"
            min={0}
            {...register('ageMonths', { valueAsNumber: true })}
          />
        </FormField>

        <FormField label="Розмір" htmlFor={id('size')} error={errors.size?.message}>
          <select {...fieldProps(id('size'), errors.size?.message)} {...register('size')}>
            {SIZES.map((size) => (
              <option key={size} value={size}>
                {SIZE_LABEL[size]}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Стать" htmlFor={id('gender')} error={errors.gender?.message}>
          <select {...fieldProps(id('gender'), errors.gender?.message)} {...register('gender')}>
            {GENDERS.map((gender) => (
              <option key={gender} value={gender}>
                {GENDER_LABEL[gender]}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label="Опис" htmlFor={id('description')} error={errors.description?.message}>
        <textarea
          {...fieldProps(id('description'), errors.description?.message)}
          rows={4}
          {...register('description')}
        />
      </FormField>

      <FormField label="Посилання на фото (необовʼязково)" htmlFor={id('image')} error={errors.imageUrl?.message}>
        <input
          {...fieldProps(id('image'), errors.imageUrl?.message)}
          type="url"
          placeholder="https://…"
          {...register('imageUrl')}
        />
      </FormField>

      {errors.root?.server && (
        <p className="pet-form__server-error" role="alert">
          {errors.root.server.message}
        </p>
      )}

      <div className="pet-form__actions">
        <Button variant="secondary" disabled={isSubmitting} onClick={onCancel}>
          Скасувати
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {isSubmitting ? 'Зберігаємо…' : 'Додати тварину'}
        </Button>
      </div>
    </form>
  );
}

export default PetForm;
