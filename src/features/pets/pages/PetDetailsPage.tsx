import { Link, useLocation, useParams } from 'react-router';
import { getErrorMessage, isNotFound } from '../../../shared/api/httpClient';
import { formatAge, formatDate } from '../../../shared/lib/format';
import { getFromSearch } from '../../../shared/lib/routerState';
import ButtonLink from '../../../shared/ui/ButtonLink';
import EmptyState from '../../../shared/ui/EmptyState';
import ErrorState from '../../../shared/ui/ErrorState';
import Spinner from '../../../shared/ui/Spinner';
import FavoriteButton from '../../favorites/components/FavoriteButton';
import PetImage from '../components/PetImage';
import { GENDER_LABEL, SIZE_LABEL, SPECIES_SINGULAR, STATUS_LABEL } from '../labels';
import { usePet } from '../hooks/usePets';
import './PetDetailsPage.scss';

function PetDetailsPage() {
  const { petId = '' } = useParams();
  const location = useLocation();
  const query = usePet(petId);
  const backTo = `/pets${getFromSearch(location.state)}`;

  if (query.isPending) return <Spinner label="Завантажуємо тварину…" />;

  if (query.isError) {
    if (isNotFound(query.error)) {
      return (
        <EmptyState title="Тварину не знайдено" hint="Можливо, її вже прибрали з каталогу.">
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

  return (
    <article className="pet-details">
      <Link className="pet-details__back" to={backTo}>
        ← До каталогу
      </Link>

      <div className="pet-details__card">
        <div className="pet-details__photo">
          <PetImage key={pet.imageUrl} src={pet.imageUrl} alt={`${pet.name}, ${pet.breed}`} species={pet.species} />
        </div>

        <div className="pet-details__info">
          <div className="pet-details__heading">
            <h1 className="pet-details__name">{pet.name}</h1>
            <span className={`pet-details__status pet-details__status--${pet.status}`}>
              {STATUS_LABEL[pet.status]}
            </span>
          </div>

          <dl className="pet-details__list">
            <dt>Вид</dt>
            <dd>{SPECIES_SINGULAR[pet.species]}</dd>
            <dt>Порода</dt>
            <dd>{pet.breed}</dd>
            <dt>Вік</dt>
            <dd>{formatAge(pet.ageMonths)}</dd>
            <dt>Розмір</dt>
            <dd>{SIZE_LABEL[pet.size]}</dd>
            <dt>Стать</dt>
            <dd>{GENDER_LABEL[pet.gender]}</dd>
            <dt>Додано</dt>
            <dd>{formatDate(pet.createdAt)}</dd>
          </dl>

          <p className="pet-details__description">{pet.description}</p>

          <div className="pet-details__actions">
            {pet.status === 'available' ? (
              <ButtonLink to={`/pets/${pet.id}/adopt`}>Подати заявку на усиновлення</ButtonLink>
            ) : (
              <p className="pet-details__note">
                {pet.status === 'pending'
                  ? 'На цю тварину вже подано заявку.'
                  : 'Цю тварину вже усиновлено.'}
              </p>
            )}
            <FavoriteButton petId={pet.id} petName={pet.name} withLabel />
          </div>
        </div>
      </div>
    </article>
  );
}

export default PetDetailsPage;
