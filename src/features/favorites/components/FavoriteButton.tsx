import { useFavoritesStore } from '../store/favoritesStore';
import './FavoriteButton.scss';

interface FavoriteButtonProps {
  petId: string;
  petName: string;
  withLabel?: boolean;
  className?: string;
}

function FavoriteButton({ petId, petName, withLabel = false, className }: FavoriteButtonProps) {
  const isFavorite = useFavoritesStore((state) => state.ids.includes(petId));
  const toggle = useFavoritesStore((state) => state.toggle);

  const classes = ['favorite-button', isFavorite ? 'favorite-button--active' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Прибрати ${petName} з обраного` : `Додати ${petName} в обране`}
      onClick={() => toggle(petId)}
    >
      <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
      {withLabel && <span>{isFavorite ? 'В обраному' : 'В обране'}</span>}
    </button>
  );
}

export default FavoriteButton;
