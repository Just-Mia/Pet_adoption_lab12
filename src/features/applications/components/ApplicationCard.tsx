import { useState } from 'react';
import { Link } from 'react-router';
import { formatDate } from '../../../shared/lib/format';
import Button from '../../../shared/ui/Button';
import PetImage from '../../pets/components/PetImage';
import type { Pet } from '../../pets/model';
import { APPLICATION_STATUS_LABEL, HOUSING_LABEL } from '../model';
import type { Application } from '../model';
import './ApplicationCard.scss';

interface ApplicationCardProps {
  application: Application;
  pet?: Pet;
  isCancelling: boolean;
  onCancel: (application: Application) => void;
}

function ApplicationCard({ application, pet, isCancelling, onCancel }: ApplicationCardProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <article className="application-card" aria-busy={isCancelling}>
      <div className="application-card__photo">
        {pet && <PetImage key={pet.imageUrl} src={pet.imageUrl} alt={pet.name} species={pet.species} />}
      </div>

      <div className="application-card__body">
        <h2 className="application-card__title">
          {pet ? (
            <Link className="application-card__link" to={`/pets/${pet.id}`}>
              {pet.name}
            </Link>
          ) : (
            `Тварина #${application.petId}`
          )}
        </h2>
        <p className="application-card__meta">
          Подано {formatDate(application.createdAt)} · {HOUSING_LABEL[application.housing]}
        </p>
        <p className="application-card__message">{application.message}</p>
        <span className={`application-card__status application-card__status--${application.status}`}>
          {APPLICATION_STATUS_LABEL[application.status]}
        </span>
      </div>

      <div className="application-card__actions">
        {isConfirming ? (
          <div role="group" aria-label="Підтвердження скасування" className="application-card__confirm">
            <span>Скасувати заявку?</span>
            <Button
              variant="danger"
              disabled={isCancelling}
              onClick={() => {
                setIsConfirming(false);
                onCancel(application);
              }}
            >
              Так
            </Button>
            <Button variant="secondary" onClick={() => setIsConfirming(false)}>
              Ні
            </Button>
          </div>
        ) : (
          <Button variant="danger" disabled={isCancelling} onClick={() => setIsConfirming(true)}>
            Скасувати заявку
          </Button>
        )}
      </div>
    </article>
  );
}

export default ApplicationCard;
