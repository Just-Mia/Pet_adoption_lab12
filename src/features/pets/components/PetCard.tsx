import { useQueryClient } from '@tanstack/react-query';
import { Link, useLocation } from 'react-router';
import { formatAge } from '../../../shared/lib/format';
import type { ViewMode } from '../../../shared/store/uiStore';
import FavoriteButton from '../../favorites/components/FavoriteButton';
import { SIZE_LABEL, SPECIES_SINGULAR, STATUS_LABEL } from '../labels';
import type { Pet } from '../model';
import { petQueries } from '../queries/petQueries';
import PetImage from './PetImage';
import './PetCard.scss';

interface PetCardProps {
  pet: Pet;
  layout?: ViewMode;
}

function PetCard({ pet, layout = 'grid' }: PetCardProps) {
  const queryClient = useQueryClient();
  const { search } = useLocation();

  const prefetchDetails = () => {
    void queryClient.prefetchQuery(petQueries.detail(pet.id));
  };

  return (
    <article className={`pet-card pet-card--${layout}`}>
      <Link
        className="pet-card__link"
        to={`/pets/${pet.id}`}
        state={{ fromSearch: search }}
        onMouseEnter={prefetchDetails}
        onFocus={prefetchDetails}
      >
        <div className="pet-card__photo">
          <PetImage key={pet.imageUrl} src={pet.imageUrl} alt={`${pet.name}, ${pet.breed}`} species={pet.species} />
        </div>
        <div className="pet-card__body">
          <h3 className="pet-card__name">{pet.name}</h3>
          <p className="pet-card__meta">
            {pet.breed} · {formatAge(pet.ageMonths)}
          </p>
          <div className="pet-card__badges">
            <span className="pet-card__badge">{SPECIES_SINGULAR[pet.species]}</span>
            <span className="pet-card__badge">{SIZE_LABEL[pet.size]}</span>
            <span className={`pet-card__badge pet-card__badge--${pet.status}`}>{STATUS_LABEL[pet.status]}</span>
          </div>
        </div>
      </Link>
      <FavoriteButton className="pet-card__favorite" petId={pet.id} petName={pet.name} />
    </article>
  );
}

export default PetCard;
