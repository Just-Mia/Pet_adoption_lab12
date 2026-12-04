import { Link, useNavigate, useParams } from 'react-router';
import { getErrorMessage, isNotFound } from '../../../shared/api/httpClient';
import { formatAge } from '../../../shared/lib/format';
import { showToast } from '../../../shared/store/toastStore';
import ButtonLink from '../../../shared/ui/ButtonLink';
import EmptyState from '../../../shared/ui/EmptyState';
import ErrorState from '../../../shared/ui/ErrorState';
import Spinner from '../../../shared/ui/Spinner';
import { usePet } from '../../pets/hooks/usePets';
import PetImage from '../../pets/components/PetImage';
import ApplicationForm from '../components/ApplicationForm';
import { useSubmitApplication } from '../hooks/useSubmitApplication';
import type { ApplicationFormData } from '../schemas/applicationSchema';
import { useApplicantStore } from '../store/applicantStore';
import './AdoptPage.scss';

function AdoptPage() {
  const { petId = '' } = useParams();
  const navigate = useNavigate();
  const query = usePet(petId);
  const submit = useSubmitApplication();
  const savedName = useApplicantStore((state) => state.name);
  const savedEmail = useApplicantStore((state) => state.email);

  if (query.isPending) return <Spinner label="Завантажуємо тварину…" />;

  if (query.isError) {
    if (isNotFound(query.error)) {
      return (
        <EmptyState title="Тварину не знайдено">
          <ButtonLink to="/pets">До каталогу</ButtonLink>
        </EmptyState>
      );
    }

    return (
      <ErrorState
        message={getErrorMessage(query.error)}
        isRetrying={query.isFetching}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const pet = query.data;

  if (pet.status !== 'available') {
    return (
      <EmptyState title={`${pet.name} більше не приймає заявки`} hint="Оберіть іншого улюбленця в каталозі.">
        <ButtonLink to="/pets">До каталогу</ButtonLink>
      </EmptyState>
    );
  }

  const handleSubmit = async (data: ApplicationFormData) => {
    await submit.mutateAsync({
      petId: pet.id,
      applicantName: data.applicantName,
      email: data.email,
      phone: data.phone,
      housing: data.housing,
      hasExperience: data.hasExperience,
      message: data.message,
    });
    showToast('Заявку надіслано. Дякуємо!', 'success');
    navigate('/applications');
  };

  return (
    <section className="adopt-page">
      <Link className="adopt-page__back" to={`/pets/${pet.id}`}>
        ← Назад до {pet.name}
      </Link>

      <h1 className="adopt-page__title">Заявка на усиновлення</h1>

      <div className="adopt-page__pet">
        <div className="adopt-page__photo">
          <PetImage key={pet.imageUrl} src={pet.imageUrl} alt={pet.name} species={pet.species} />
        </div>
        <div>
          <p className="adopt-page__pet-name">{pet.name}</p>
          <p className="adopt-page__pet-meta">
            {pet.breed} · {formatAge(pet.ageMonths)}
          </p>
        </div>
      </div>

      <div className="adopt-page__form">
        <ApplicationForm defaultName={savedName} defaultEmail={savedEmail ?? ''} onSubmit={handleSubmit} />
      </div>
    </section>
  );
}

export default AdoptPage;
