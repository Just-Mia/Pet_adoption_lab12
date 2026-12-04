import { useQueries } from '@tanstack/react-query';
import { getErrorMessage, isNotFound } from '../../../shared/api/httpClient';
import Button from '../../../shared/ui/Button';
import ButtonLink from '../../../shared/ui/ButtonLink';
import EmptyState from '../../../shared/ui/EmptyState';
import Spinner from '../../../shared/ui/Spinner';
import PetCard from '../../pets/components/PetCard';
import { petQueries } from '../../pets/queries/petQueries';
import { useFavoritesStore } from '../store/favoritesStore';
import './FavoritesPage.scss';

function FavoritesPage() {
  const ids = useFavoritesStore((state) => state.ids);
  const toggle = useFavoritesStore((state) => state.toggle);
  const results = useQueries({ queries: ids.map((id) => petQueries.detail(id)) });

  if (ids.length === 0) {
    return (
      <EmptyState title="В обраному поки порожньо" hint="Натискайте ♡ на картках тварин, щоб зберегти їх тут.">
        <ButtonLink to="/pets">До каталогу</ButtonLink>
      </EmptyState>
    );
  }

  return (
    <section className="favorites-page">
      <h1 className="favorites-page__title">Обране</h1>

      <ul className="favorites-page__list">
        {results.map((result, index) => {
          const id = ids[index];

          if (result.isPending) {
            return (
              <li key={id}>
                <Spinner label="Завантажуємо…" />
              </li>
            );
          }

          if (result.isError) {
            return (
              <li key={id} className="favorites-page__broken" role="alert">
                <p>
                  {isNotFound(result.error)
                    ? `Тварини #${id} більше немає в каталозі.`
                    : getErrorMessage(result.error)}
                </p>
                <div className="favorites-page__broken-actions">
                  {!isNotFound(result.error) && (
                    <Button variant="secondary" isLoading={result.isFetching} onClick={() => void result.refetch()}>
                      Спробувати ще
                    </Button>
                  )}
                  <Button variant="danger" onClick={() => toggle(id)}>
                    Прибрати з обраного
                  </Button>
                </div>
              </li>
            );
          }

          return (
            <li key={id}>
              <PetCard pet={result.data} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default FavoritesPage;
